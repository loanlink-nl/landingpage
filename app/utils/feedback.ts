/** Vaste teksten van de feedbackknop op de proefversie (zelfde opzet als de cockpit, SPEC-271). */
export const FEEDBACK_TEKST = {
	knop: "Feedback",
	titel: "Feedback op de proefversie",
	uitleg:
		"Typ of spreek in wat je opvalt of wat beter kan. Noem geen e-mailadressen, rekeningnummers of BSN's. Het adres van de pagina en het onderdeel waar je naar kijkt gaan vanzelf mee; een schermafbeelding niet.",
	feedback: "Wat wil je ons laten weten?",
	naam: "Je naam",
	inspreken: "Inspreken",
	stopInspreken: "Stop met inspreken",
	luistert: "De microfoon luistert. Je tekst verschijnt in het veld.",
	geenMicrofoon:
		"De browser geeft geen toegang tot de microfoon. Geef toegang of typ je feedback.",
	inspreekFout: "Inspreken lukt nu niet. Typ je feedback of probeer het opnieuw.",
	meegestuurd: "Wat gaat er mee?",
	annuleren: "Annuleren",
	versturen: "Versturen",
	bezig: "Bezig met versturen…",
	sluiten: "Sluiten",
	bedankt: (nummer: number) =>
		`Dank je. Je feedback staat als melding ${nummer} klaar.`,
	beideVelden: "Vul je feedback en je naam in.",
	privacy:
		"Haal e-mailadressen, rekeningnummers en BSN's uit de tekst en probeer het opnieuw.",
	teVaak: "Er is net veel feedback verstuurd. Probeer het over een paar minuten opnieuw.",
	mislukt: "Versturen is niet gelukt. Probeer het opnieuw.",
} as const;

export const FEEDBACK_MAX_TEKENS = 2000;
