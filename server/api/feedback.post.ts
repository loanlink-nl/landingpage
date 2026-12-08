/**
 * Feedback van testers op de proefversie (Railway staging). Wordt een GitHub-issue met
 * label "feedback" in de eerste repo uit FEEDBACK_REPO waar het token mag schrijven
 * (standaard loanlink-nl/landingpage, anders loanlink-nl/mono). Niet label "review":
 * dat pakt de bouwketen van de cockpit op.
 * Alleen actief als FEEDBACK_KNOP=1 bij de build; op loanlink.nl dus altijd 404.
 * Opzet en privacyregels als de feedbackknop van de cockpit (mono, SPEC-199/271).
 */
import type { H3Event } from "h3";

const MAX_TEKENS = 2000;
// Een melding is hooguit een paar KB; grotere verzoeken weigeren (geheugen beschermen).
const MAX_BODY_BYTES = 16 * 1024;
const GITHUB_TIMEOUT_MS = 10_000;
// Eenvoudige rem tegen volspammen via de openbare proef-URL: per serverinstantie.
const MAX_PER_UUR = 30;
const verstuurd: number[] = [];

// E-mail, IBAN en BSN-vorm (zelfde lijst als mono apps/backend/src/services/reviewIssue.ts).
const PRIVACY_PATRONEN = [
	/[^\s@]+@[^\s@]+\.[^\s@]+/,
	/(?<![A-Za-z0-9])[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,3})?(?![A-Za-z0-9])/i,
	/(?<!\d)\d{9}(?!\d)/,
];

const PAD = /^\/[A-Za-z0-9/_.-]{0,199}$/;
const SECTIE = /^[A-Za-z0-9_-]{0,60}$/;
const VENSTER = /^\d{1,5}x\d{1,5}$/;
const VERSIE = /^[0-9a-f]{0,40}$/;

function tekst(waarde: unknown, verplicht: boolean, max = MAX_TEKENS): string {
	if (waarde === undefined && !verplicht) return "";
	if (typeof waarde !== "string") throw createError({ statusCode: 400 });
	const schoon = waarde.trim();
	if ((verplicht && !schoon) || schoon.length > max)
		throw createError({ statusCode: 400 });
	return schoon;
}

function veld(waarde: unknown, patroon: RegExp): string {
	if (typeof waarde !== "string" || !patroon.test(waarde))
		throw createError({ statusCode: 400 });
	return waarde;
}

/** Omheind codeblok zonder backticks: geen @-mentions, links of markdown uit de vrije tekst. */
function codeblok(inhoud: string): string {
	return ["```text", inhoud.replaceAll("`", "'"), "```"].join("\n");
}

export default defineEventHandler(async (event) => {
	if (!useRuntimeConfig(event).public.feedbackKnop) {
		throw createError({ statusCode: 404 });
	}
	const token = process.env.FEEDBACK_GITHUB_TOKEN?.trim();
	if (!token) throw createError({ statusCode: 503 });

	const body = await leesBeperkt(event);
	// Honeypot: een verborgen veld dat mensen niet invullen.
	if (body.website) return { nummer: 0 };

	const watZieJe = tekst(body.watZieJe, true);
	const watVerwachtJe = tekst(body.watVerwachtJe, true);
	const naam = tekst(body.naam, false, 60);
	const pad = veld(body.pad, PAD);
	const sectie = veld(body.sectie ?? "", SECTIE);
	const venster = veld(body.venster, VENSTER);
	const versie = veld(body.versie ?? "", VERSIE);

	if (
		[watZieJe, watVerwachtJe, naam].some((t) =>
			PRIVACY_PATRONEN.some((p) => p.test(t))
		)
	) {
		throw createError({ statusCode: 422, statusMessage: "privacy" });
	}

	const nu = Date.now();
	while (verstuurd.length && nu - verstuurd[0]! > 3_600_000) verstuurd.shift();
	if (verstuurd.length >= MAX_PER_UUR) {
		throw createError({ statusCode: 429 });
	}
	verstuurd.push(nu);

	const context = [
		["Pagina", pad],
		["Onderdeel", sectie || "(bovenaan)"],
		["Venster", venster],
		["Versie", versie ? versie.slice(0, 7) : "onbekend"],
		["Tester", naam || "(geen naam)"],
		["Tijdstip", new Date(nu).toISOString()],
	].map(([k, v]) => `- ${k}: \`${String(v).replaceAll("`", "'")}\``);

	// Eerste repo waar het token issues mag maken; bij 403/404 de volgende uit de lijst.
	const repos = (
		process.env.FEEDBACK_REPO?.trim() ||
		"loanlink-nl/landingpage,loanlink-nl/mono"
	)
		.split(",")
		.map((r) => r.trim())
		.filter(Boolean);
	const issueTekst = JSON.stringify({
		title: `Website-feedback: ${pad}${sectie ? `#${sectie}` : ""}`,
		body: [
			"Feedback op de proefversie van loanlink.nl.",
			"",
			"## Context",
			"",
			...context,
			"",
			"## Wat zie je?",
			"",
			codeblok(watZieJe),
			"",
			"## Wat wil je anders?",
			"",
			codeblok(watVerwachtJe),
			"",
		].join("\n"),
		labels: ["feedback"],
	});
	let antwoord: Response | null = null;
	for (const repo of repos) {
		try {
			antwoord = await fetch(`https://api.github.com/repos/${repo}/issues`, {
				method: "POST",
				headers: {
					Accept: "application/vnd.github+json",
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json",
					"User-Agent": "loanlink-website-feedback",
					"X-GitHub-Api-Version": "2022-11-28",
				},
				body: issueTekst,
				signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
			});
		} catch {
			throw createError({ statusCode: 502 });
		}
		if (antwoord.ok) break;
		console.error(
			"[feedback] GitHub weigerde het issue",
			repo,
			antwoord.status
		);
		if (antwoord.status !== 403 && antwoord.status !== 404) break;
	}
	if (!antwoord?.ok) throw createError({ statusCode: 502 });
	const issue = (await antwoord.json()) as { number?: unknown };
	if (typeof issue.number !== "number") throw createError({ statusCode: 502 });
	return { nummer: issue.number };
});

/** Leest de body in stukken en stopt boven MAX_BODY_BYTES, ook zonder Content-Length. */
async function leesBeperkt(event: H3Event): Promise<Record<string, unknown>> {
	const teGroot = () => createError({ statusCode: 413 });
	if (Number(getRequestHeader(event, "content-length") ?? 0) > MAX_BODY_BYTES)
		throw teGroot();
	const stream = getRequestWebStream(event);
	if (!stream) throw createError({ statusCode: 400 });
	const reader = stream.getReader();
	const stukken: Uint8Array[] = [];
	let grootte = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		grootte += value.byteLength;
		if (grootte > MAX_BODY_BYTES) {
			await reader.cancel();
			throw teGroot();
		}
		stukken.push(value);
	}
	const bytes = new Uint8Array(grootte);
	let plek = 0;
	for (const stuk of stukken) {
		bytes.set(stuk, plek);
		plek += stuk.byteLength;
	}
	let body: unknown;
	try {
		body = JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		throw createError({ statusCode: 400 });
	}
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		throw createError({ statusCode: 400 });
	}
	return body as Record<string, unknown>;
}
