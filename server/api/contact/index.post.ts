/**
 * Contactformulier op de website (besluit Gustaaf 17-12-2026: mail naar info@loanlink.nl).
 * Stuurt één mail via Postmark naar het adres uit app/utils/company.ts, met het adres van
 * de bezoeker als Reply-To. De site bewaart zelf niets. Alleen actief met POSTMARK_API_KEY
 * en POSTMARK_MAIL_USER (afzender); anders 404.
 */
import type { H3Event } from "h3";
import { company } from "../../../app/utils/company";
import { contactMailKlaar } from "../../utils/contactMail";

const MAX_BODY_BYTES = 16 * 1024;
const MAX_VRAAG = 3000;
const POSTMARK_TIMEOUT_MS = 10_000;
// Rem tegen volspammen: per serverinstantie, per uur.
const MAX_PER_UUR = 20;
const verstuurd: number[] = [];

const EMAIL = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[A-Za-z]{2,24}$/;
const WEERGAVE = /^(adviseur|woonstart)?$/;

function tekst(waarde: unknown, max: number): string {
	if (typeof waarde !== "string") throw createError({ statusCode: 400 });
	const schoon = waarde.trim();
	if (!schoon || schoon.length > max) throw createError({ statusCode: 400 });
	return schoon;
}

export default defineEventHandler(async (event) => {
	if (!contactMailKlaar()) throw createError({ statusCode: 404 });

	const body = await leesBeperkt(event);
	// Honeypot: een verborgen veld dat mensen niet invullen.
	if (body.website) return { ok: true };

	const naam = tekst(body.naam, 100).replace(/[\r\n]+/g, " ");
	const email = tekst(body.email, 254);
	if (!EMAIL.test(email)) throw createError({ statusCode: 400 });
	const vraag = tekst(body.vraag, MAX_VRAAG);
	const weergave =
		typeof body.weergave === "string" && WEERGAVE.test(body.weergave)
			? body.weergave
			: "";

	const nu = Date.now();
	while (verstuurd.length && nu - verstuurd[0]! > 3_600_000) verstuurd.shift();
	if (verstuurd.length >= MAX_PER_UUR) throw createError({ statusCode: 429 });
	verstuurd.push(nu);

	const bron = weergave === "woonstart" ? "Woonstart" : "LoanLink";
	let antwoord: Response;
	try {
		antwoord = await fetch("https://api.postmarkapp.com/email", {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json",
				"X-Postmark-Server-Token": process.env.POSTMARK_API_KEY!.trim(),
			},
			body: JSON.stringify({
				From: `Website LoanLink <${process.env.POSTMARK_MAIL_USER!.trim()}>`,
				To: company.email,
				ReplyTo: email,
				Subject: `Contactformulier ${bron}: vraag van ${naam.slice(0, 60)}`,
				TextBody: [
					`Via het contactformulier op de website (${bron}).`,
					"",
					`Naam: ${naam}`,
					`E-mail: ${email}`,
					"",
					vraag,
					"",
					"Beantwoorden: gebruik Beantwoorden, dan gaat je mail naar de afzender.",
				].join("\n"),
				MessageStream: "outbound",
			}),
			signal: AbortSignal.timeout(POSTMARK_TIMEOUT_MS),
		});
	} catch {
		throw createError({ statusCode: 502 });
	}
	if (!antwoord.ok) {
		console.error("[contact] Postmark weigerde de mail", antwoord.status);
		throw createError({ statusCode: 502 });
	}
	return { ok: true };
});

/** Alleen een body met Content-Length tot MAX_BODY_BYTES (zelfde regel als /api/feedback). */
async function leesBeperkt(event: H3Event): Promise<Record<string, unknown>> {
	const lengte = getRequestHeader(event, "content-length");
	if (lengte === undefined || !/^\d+$/.test(lengte)) {
		throw createError({ statusCode: 411 });
	}
	if (Number(lengte) > MAX_BODY_BYTES) throw createError({ statusCode: 413 });
	const ruw = await readRawBody(event, "utf8");
	let body: unknown;
	try {
		body = JSON.parse(ruw ?? "");
	} catch {
		throw createError({ statusCode: 400 });
	}
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		throw createError({ statusCode: 400 });
	}
	return body as Record<string, unknown>;
}
