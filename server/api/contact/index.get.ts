import { contactMailKlaar } from "../../utils/contactMail";
/**
 * Staat het contactformulier aan? Alleen als de site mail mag versturen (Postmark-sleutel
 * en afzender gezet). Zonder: 404, en de site toont alleen "Mail LoanLink" en bellen.
 */
export default defineEventHandler(() => {
	if (!contactMailKlaar()) throw createError({ statusCode: 404 });
	return { aan: true };
});
