/**
 * Kortlevende Speechmatics-sleutel (60 s) om op de proefversie feedback in te spreken.
 * Zelfde aanpak als de cockpit (mono SPEC-271): de audio gaat live van de browser naar
 * Speechmatics, de server bewaart niets. Alleen actief als FEEDBACK_KNOP=1 bij de build.
 */
const TTL_SECONDEN = 60;
// Rem tegen misbruik van de openbare proef-URL (elke sleutel kost spraakminuten): per serverinstantie.
const MAX_PER_UUR = 20;
const uitgegeven: number[] = [];

export default defineEventHandler(async (event) => {
	if (!useRuntimeConfig(event).public.feedbackKnop) {
		throw createError({ statusCode: 404 });
	}
	const apiKey = process.env.SPEECHMATICS_API_KEY?.trim();
	if (!apiKey) throw createError({ statusCode: 503 });

	const nu = Date.now();
	while (uitgegeven.length && nu - uitgegeven[0]! > 3_600_000) uitgegeven.shift();
	if (uitgegeven.length >= MAX_PER_UUR) throw createError({ statusCode: 429 });
	uitgegeven.push(nu);

	setResponseHeader(event, "Cache-Control", "no-store");
	const antwoord = await fetch("https://mp.speechmatics.com/v1/api_keys?type=rt", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`,
		},
		body: JSON.stringify({ ttl: TTL_SECONDEN, region: "eu" }),
		signal: AbortSignal.timeout(10_000),
	}).catch(() => null);
	if (!antwoord?.ok) throw createError({ statusCode: 502 });
	const { key_value: sleutel } = (await antwoord.json()) as { key_value?: unknown };
	if (typeof sleutel !== "string" || !sleutel) throw createError({ statusCode: 502 });
	return { sleutel };
});
