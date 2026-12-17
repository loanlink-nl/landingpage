/** Het contactformulier mailt via Postmark (zelfde dienst als de LoanLink-backend). */
export function contactMailKlaar(): boolean {
	return Boolean(
		process.env.POSTMARK_API_KEY?.trim() &&
		process.env.POSTMARK_MAIL_USER?.trim()
	);
}
