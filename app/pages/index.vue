<template>
	<!-- Inhoud, opmaak en werking komen uit het ontwerp "LoanLink nieuwe richting" (5-12-2026):
	     app/assets/site/body.html, public/site.css, public/site.js en public/assets/.
	     Bedrijfsgegevens worden hieronder ingevuld vanuit app/utils/company.ts. -->
	<!-- eslint-disable-next-line vue/no-v-html -- vaste eigen inhoud uit de repo, geen invoer van bezoekers -->
	<div class="nieuwe-site" v-html="html" />
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import bodyHtml from "~/assets/site/body.html?raw";
import { company } from "~/utils/company";

const html = Object.entries(company).reduce(
	(out, [key, value]) => out.replaceAll(`%%${key}%%`, String(value)),
	bodyHtml
);

useHead({
	title: "LoanLink — van klantvraag tot ingediende aanvraag",
	titleTemplate: "%s",
	htmlAttrs: { lang: "nl" },
	link: [{ rel: "stylesheet", href: "/site.css" }],
});

useSeoMeta({
	description:
		"LoanLink verbindt klantgegevens, documenten, advies, klantcommunicatie en HDN-aanvragen. Woonstart helpt consumenten hun adviesgesprek voorbereiden.",
});

// Vast deelplaatje (1200×600) in public/. Zelf tekenen op de server gaf een 500 onder Bun:
// ultrahtml (via satori-html) rekent op een RegExp.source die Bun anders teruggeeft.
const deelplaatje = `${useSiteConfig().url}/deelplaatje.png`;
useSeoMeta({
	ogImage: deelplaatje,
	ogImageWidth: 1200,
	ogImageHeight: 600,
	ogImageType: "image/png",
	ogImageAlt: "LoanLink — Van klantvraag tot ingediende aanvraag",
	twitterCard: "summary_large_image",
	twitterImage: deelplaatje,
});

type Rekenregels = {
	calculateAffordability: (invoer: {
		primaryIncome: number;
		partnerIncome: number;
		monthlyObligations: number;
		interestRate: number;
		isSingleBuyer: boolean;
		energyLabel: null;
	}) => { roughMaxLoan: number };
};

function laadScript(src: string): Promise<void> {
	return new Promise((resolve, reject) => {
		const script = document.createElement("script");
		script.src = src;
		script.dataset.site = "loanlink";
		script.onload = () => resolve();
		script.onerror = () => reject(new Error(`${src} niet geladen`));
		document.body.appendChild(script);
	});
}

// Is deze homepage al weer verlaten terwijl de rekenregels nog laadden, dan laadt
// deze (oude) instantie de paginascripts niet meer; de nieuwe doet dat zelf.
let actief = true;
onBeforeUnmount(() => {
	actief = false;
});

// De rekenregels één keer laden; de paginascripts bij elke keer dat de homepage
// getoond wordt, omdat de inhoud dan opnieuw in de pagina staat.
onMounted(async () => {
	// "Cookie-instellingen" in de footer opent de bestaande cookiebanner opnieuw,
	// net als in TheFooter.vue (ook na navigatie binnen de site).
	document.querySelectorAll("[data-cookie-settings]").forEach((knop) =>
		knop.addEventListener("click", async () => {
			const CookieConsent = await import("vanilla-cookieconsent");
			CookieConsent.show(true);
		})
	);

	// Lukt het laden van de rekenregels niet, dan werkt de rest van de pagina
	// gewoon; het rekenvoorbeeld toont dan zijn eigen melding.
	const w = window as unknown as { WoonStartRules?: unknown };
	if (!w.WoonStartRules) {
		await laadScript("/woonstart-rules.js").catch((fout) =>
			console.error(fout)
		);
	}
	if (!actief) return;
	vulVoorbeeldbedragen();
	document
		.querySelectorAll('script[data-site="loanlink"][src="/site.js"]')
		.forEach((el) => el.remove());
	await laadScript("/site.js").catch((fout) => {
		console.error(fout);
		if (actief) toonHerlaadMelding();
	});
});

// De vaste voorbeelden bovenaan komen uit dezelfde rekenregels als het rekenvoorbeeld
// eronder, zodat ze gelijk lopen en op 1 januari mee overgaan op de normen 2027.
// Laden de rekenregels niet, dan blijft de tekst uit body.html staan (normen 2026).
function vulVoorbeeldbedragen() {
	const regels = (window as unknown as { WoonStartRules?: Rekenregels })
		.WoonStartRules;
	if (!regels) return;
	const voorbeelden: Record<string, [number, number]> = {
		alleen: [40000, 0],
		samen: [40000, 30000],
		"minder-werken": [40000, 24000],
	};
	document.querySelectorAll<HTMLElement>("[data-leenbedrag]").forEach((el) => {
		const inkomens = voorbeelden[el.dataset.leenbedrag ?? ""];
		if (!inkomens) return;
		const [primaryIncome, partnerIncome] = inkomens;
		const { roughMaxLoan } = regels.calculateAffordability({
			primaryIncome,
			partnerIncome,
			monthlyObligations: 0,
			interestRate: 3.91,
			isSingleBuyer: partnerIncome === 0,
			energyLabel: null,
		});
		el.textContent = roughMaxLoan.toLocaleString("nl-NL");
	});
	// Zelfde datumgrens als in woonstart-rules.js.
	const normjaar = new Date().getFullYear() >= 2027 ? "2027" : "2026";
	document.querySelectorAll("[data-normjaar]").forEach((el) => {
		el.textContent = normjaar;
	});
}

// Zonder site.js werken de knoppen van de demo niet: zeg dat en bied herladen aan.
function toonHerlaadMelding() {
	if (document.querySelector("[data-site-fout]")) return;
	const melding = document.createElement("div");
	melding.dataset.siteFout = "";
	melding.setAttribute("role", "alert");
	melding.style.cssText =
		"position:fixed;top:1rem;left:50%;transform:translateX(-50%);z-index:9000;" +
		"background:#fff;color:#241338;border:1px solid #e8e1ef;border-radius:12px;" +
		"padding:.75rem 1rem;box-shadow:0 6px 20px rgb(62 33 100 / 20%);" +
		"display:flex;gap:.75rem;align-items:center;max-width:calc(100% - 2rem)";
	const tekst = document.createElement("span");
	tekst.textContent =
		"Een deel van deze pagina is niet geladen, daardoor werken de knoppen niet.";
	const knop = document.createElement("button");
	knop.type = "button";
	knop.textContent = "Opnieuw laden";
	knop.style.cssText =
		"background:#7a2be0;color:#fff;border:0;border-radius:999px;padding:.4rem .9rem;font-weight:700;cursor:pointer";
	knop.addEventListener("click", () => window.location.reload());
	melding.append(tekst, knop);
	document.body.appendChild(melding);
}
</script>
