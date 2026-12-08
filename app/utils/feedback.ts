/** Vaste teksten van de feedbackknop op de proefversie (zelfde opzet als de cockpit, SPEC-271). */
export const FEEDBACK_TEKST = {
	knop: "Feedback",
	titel: "Feedback op de proefversie",
	uitleg:
		"Typ wat je ziet en wat je anders wilt. Noem geen e-mailadressen, rekeningnummers of BSN's; de pagina en het stuk waar je naar kijkt gaan vanzelf mee.",
	watZieJe: "Wat zie je?",
	watVerwachtJe: "Wat wil je anders?",
	naam: "Je naam (mag leeg)",
	meegestuurd: "Wat gaat er mee?",
	annuleren: "Annuleren",
	versturen: "Versturen",
	bezig: "Bezig met versturen…",
	sluiten: "Sluiten",
	bedankt: (nummer: number) =>
		`Dank je. Je feedback staat als melding ${nummer} klaar.`,
	beideVelden: "Vul beide velden in.",
	privacy:
		"Haal e-mailadressen, rekeningnummers en BSN's uit de tekst en probeer het opnieuw.",
	teVaak: "Er is net veel feedback verstuurd. Probeer het over een paar minuten opnieuw.",
	mislukt: "Versturen is niet gelukt. Probeer het opnieuw.",
} as const;

export const FEEDBACK_MAX_TEKENS = 2000;
