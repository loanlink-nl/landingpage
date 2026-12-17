import { contactMailKlaar } from "../../utils/contactMail";

/**
 * Staat het contactformulier aan? Alleen als de site mail mag versturen (Postmark-sleutel
 * en afzender gezet). Altijd 200 (een 404 geeft een browserfout in de console);
 * bij aan: false toont de site alleen "Mail LoanLink" en bellen.
 */
export default defineEventHandler(() => ({ aan: contactMailKlaar() }));
