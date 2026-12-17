// Inspreken op de proefversie: microfoon → Speechmatics (realtime, Nederlands) → tekst.
// Overgenomen uit de cockpit (mono apps/cockpit/src/lib/spraak.ts, SPEC-271). De audio gaat live
// naar Speechmatics en wordt nergens bewaard. De client laadt pas bij de eerste klik op Inspreken.
import type { RecognitionResult } from "@speechmatics/real-time-client";
import { SPRAAK_WOORDEN } from "./spraakWoorden";

export type Spraakopname = { stop: () => Promise<void> };

export const spraakMogelijk = () =>
	typeof navigator !== "undefined" &&
	typeof navigator.mediaDevices?.getUserMedia === "function" &&
	typeof globalThis.MediaRecorder === "function";

function afbreekFout(): DOMException {
	return new DOMException("Spraak afgebroken", "AbortError");
}

/** Woorden en leestekens aan elkaar, zoals Speechmatics ze aanlevert (attaches_to). */
export function resultatenNaarTekst(resultaten: RecognitionResult[]): string {
	let tekst = "";
	for (const { alternatives, attaches_to } of resultaten) {
		const inhoud = alternatives?.[0]?.content;
		if (!inhoud) continue;
		tekst += tekst === "" || attaches_to === "previous" ? inhoud : ` ${inhoud}`;
	}
	return tekst;
}

/** Zo lang wachten we hooguit op de bevestiging van de laatste audio (Devin #1082). */
const BEVESTIG_TIMEOUT_MS = 3000;

export async function startSpraak(
	sleutel: string,
	terugmelding: {
		/** Definitieve tekst: wordt aan het veld toegevoegd. */
		opTekst: (tekst: string) => void;
		/** Voorlopige tekst: alleen zichtbaar tot de definitieve komt. */
		opTussentekst: (tekst: string) => void;
		/** De verbinding viel onverwacht weg: opname en microfoon zijn al gestopt. */
		opWeggevallen?: () => void;
	},
	/** Afbreken tijdens het opstarten (Stop of weg van de pagina): de microfoon gaat meteen dicht. */
	signal?: AbortSignal,
): Promise<Spraakopname> {
	if (signal?.aborted) throw afbreekFout();
	// Eerst de module laden: mislukt dat, dan is de microfoon nog niet open (Devin #47).
	const { RealtimeClient } = await import("@speechmatics/real-time-client");
	if (signal?.aborted) throw afbreekFout();
	const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
	// Met een woordenlijst kan het starten tot 15 s duren (Speechmatics); standaard wacht de client 10 s.
	const client = new RealtimeClient({ connectionTimeout: 20_000 });
	const stopMicrofoon = () => {
		for (const spoor of stream.getTracks()) spoor.stop();
	};
	if (signal?.aborted) {
		stopMicrofoon();
		throw afbreekFout();
	}
	// Afbreken terwijl we op de verbinding wachten: microfoon direct vrij (CodeRabbit #1083).
	const opAfbreken = () => stopMicrofoon();
	signal?.addEventListener("abort", opAfbreken, { once: true });
	// Elk verstuurd audioblok krijgt van Speechmatics een AudioAdded met volgnummer. Pas als het
	// laatste blok bevestigd is, sturen we EndOfStream: anders valt het laatste woord weg.
	let verzonden = 0;
	let bevestigd = 0;
	let opBevestiging: (() => void) | null = null;
	client.addEventListener("receiveMessage", ({ data }) => {
		if (data.message === "AudioAdded") {
			bevestigd = data.seq_no;
			if (bevestigd >= verzonden) opBevestiging?.();
		} else if (data.message === "AddPartialTranscript") {
			terugmelding.opTussentekst(resultatenNaarTekst(data.results));
		} else if (data.message === "AddTranscript") {
			const tekst = resultatenNaarTekst(data.results);
			terugmelding.opTussentekst("");
			if (tekst) terugmelding.opTekst(tekst);
		}
	});
	let recorder: MediaRecorder;
	try {
		await client.start(sleutel, {
			transcription_config: {
				language: "nl",
				enable_partials: true,
				max_delay_mode: "flexible",
				additional_vocab: SPRAAK_WOORDEN,
			},
		});
		if (signal?.aborted) throw afbreekFout();
		recorder = new MediaRecorder(stream);
	} catch (fout) {
		signal?.removeEventListener("abort", opAfbreken);
		stopMicrofoon();
		void client.stopRecognition({ noTimeout: true }).catch(() => {});
		throw signal?.aborted ? afbreekFout() : fout;
	}
	signal?.removeEventListener("abort", opAfbreken);
	let weggevallen = false;
	recorder.ondataavailable = (event) => {
		// Na een weggevallen verbinding gaat het laatste blok nergens heen (CodeRabbit #1083).
		if (event.data.size > 0 && !weggevallen) {
			client.sendAudio(event.data);
			verzonden += 1;
		}
	};
	recorder.start(100);

	let gestopt: Promise<void> | null = null;
	// Verbinding valt weg zonder dat wij stopten: opname en microfoon stoppen, aanroeper seinen.
	client.addEventListener("socketStateChange", ({ socketState }) => {
		if (gestopt || (socketState !== "closing" && socketState !== "closed")) {
			return;
		}
		gestopt = Promise.resolve();
		weggevallen = true;
		if (recorder.state !== "inactive") recorder.stop();
		stopMicrofoon();
		terugmelding.opWeggevallen?.();
	});
	async function stop(): Promise<void> {
		// Het laatste blok komt via dataavailable vóór het stop-event van de recorder.
		if (recorder.state !== "inactive") {
			await new Promise<void>((klaar) => {
				recorder.addEventListener("stop", () => klaar(), { once: true });
				recorder.stop();
			});
		}
		stopMicrofoon();
		if (bevestigd < verzonden) {
			await new Promise<void>((klaar) => {
				const timer = setTimeout(klaar, BEVESTIG_TIMEOUT_MS);
				opBevestiging = () => {
					clearTimeout(timer);
					klaar();
				};
			});
		}
		// Wacht op EndOfTranscript: de laatste tekst komt daarvóór binnen.
		await client.stopRecognition().catch(() => {});
	}
	return {
		stop: () => {
			gestopt ??= stop();
			return gestopt;
		},
	};
}
