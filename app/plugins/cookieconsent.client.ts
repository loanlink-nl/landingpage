import "vanilla-cookieconsent/dist/cookieconsent.css";
import * as CookieConsent from "vanilla-cookieconsent";

/**
 * Cookiebanner (Telecommunicatiewet art. 11.7a / AVG).
 *
 * Eén keuze: "Alleen noodzakelijk" of "Accepteren". Accepteren = de Meta-pixel
 * en Google Analytics mogen laden (cookies van Meta en Google). Zonder
 * toestemming laadt er niets van Meta of Google. PostHog is cookieloos en valt
 * hier niet onder (posthog.client.ts).
 *
 * GA-meet-ID komt uit runtimeConfig.public.gaMeasurementId: env
 * GA_MEASUREMENT_ID bij de build. Leeg = geen Google Analytics.
 *
 * Pixel-ID komt uit runtimeConfig.public.metaPixelId: env META_PIXEL_ID bij de
 * build, of NUXT_PUBLIC_META_PIXEL_ID tijdens het draaien. Leeg = geen pixel.
 *
 * Bekende beperking van de controle (scripts/check-site.mjs): op localhost kan
 * het wissen van cookies op het hoofddomein (.loanlink.nl) niet getoetst worden.
 *
 * Verandert er iets aan wat er na toestemming laadt? Verhoog dan REVISION,
 * zodat elke bezoeker opnieuw gevraagd wordt.
 */
const REVISION = 2;
const ADS = "advertenties";
const isAdsCookie = (name: string) => /^(_fb[pc]|_ga(_.*)?)$/.test(name);

export default defineNuxtPlugin(() => {
	const { metaPixelId, gaMeasurementId } = useRuntimeConfig().public as {
		metaPixelId?: string;
		gaMeasurementId?: string;
	};
	const router = useRouter();
	let pixelLoaded = false;
	let gaLoaded = false;

	function loadGa() {
		if (gaLoaded || !gaMeasurementId) return;
		gaLoaded = true;
		// Officiële gtag-code, alleen na toestemming geladen. Geen advertentie-
		// signalen en geen koppeling met Google-advertenties; cookies 13 maanden.
		const w = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void };
		w.dataLayer = w.dataLayer || [];
		const gtag = function (..._args: unknown[]) {
			// gtag verwacht het arguments-object, niet een array.
			// eslint-disable-next-line prefer-rest-params
			w.dataLayer.push(arguments);
		};
		w.gtag = gtag;
		gtag("consent", "default", {
			analytics_storage: "granted",
			ad_storage: "denied",
			ad_user_data: "denied",
			ad_personalization: "denied",
		});
		gtag("js", new Date());
		gtag("config", gaMeasurementId, {
			allow_google_signals: false,
			allow_ad_personalization_signals: false,
			cookie_expires: 60 * 60 * 24 * 395,
		});
		const script = document.createElement("script");
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
		document.head.appendChild(script);
		// GA4 telt navigaties binnen de site zelf (enhanced measurement, history).
	}

	function loadPixel() {
		if (pixelLoaded || !metaPixelId) return;
		pixelLoaded = true;
		// Officiële Meta-pixelcode, alleen na toestemming geladen.
		type Fbq = ((...args: unknown[]) => void) & {
			callMethod?: (...args: unknown[]) => void;
			queue: unknown[][];
			push: Fbq;
			loaded: boolean;
			version: string;
		};
		const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
		if (!w.fbq) {
			const fbq = function (...args: unknown[]) {
				if (fbq.callMethod) fbq.callMethod(...args);
				else fbq.queue.push(args);
			} as Fbq;
			fbq.push = fbq;
			fbq.loaded = true;
			fbq.version = "2.0";
			fbq.queue = [];
			w.fbq = fbq;
			w._fbq = fbq;
			const script = document.createElement("script");
			script.async = true;
			script.src = "https://connect.facebook.net/en_US/fbevents.js";
			document.head.appendChild(script);
		}
		const fbq = w.fbq!;
		// Geen automatische knop-/formulierdetectie; alleen paginabezoeken.
		fbq("set", "autoConfig", false, metaPixelId);
		fbq("init", metaPixelId);
		fbq("track", "PageView");
		// Eén PageView per pagina: de eerste router-navigatie van Nuxt (zelfde pad)
		// niet nog eens tellen.
		let lastPath = window.location.pathname;
		router.afterEach((to) => {
			if (to.path === lastPath) return;
			lastPath = to.path;
			if (CookieConsent.acceptedCategory(ADS)) fbq("track", "PageView");
		});
	}

	// Wist cookies van Meta en Google (op host én hoofddomein).
	function clearAds() {
		const host = window.location.hostname;
		const parent = host.split(".").slice(-2).join(".");
		for (const cookie of document.cookie.split(";")) {
			const name = cookie.split("=")[0]?.trim();
			if (name && isAdsCookie(name)) {
				for (const domain of ["", `; domain=.${host}`, `; domain=.${parent}`]) {
					document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
				}
			}
		}
	}

	function sync({ changed }: { changed: boolean }) {
		if (CookieConsent.acceptedCategory(ADS)) {
			loadPixel();
			loadGa();
		} else {
			// GA in deze pagina meteen stilzetten: anders kan het vertrekkende
			// document bij het herladen nog een meting sturen.
			if (gaLoaded && gaMeasurementId) {
				const w = window as unknown as Record<string, unknown> & {
					gtag?: (...args: unknown[]) => void;
				};
				w[`ga-disable-${gaMeasurementId}`] = true;
				w.gtag?.("consent", "update", { analytics_storage: "denied" });
			}
			clearAds();
			// Pixel of GA draaide al in deze pagina: herladen zodat ze echt weg zijn.
			if (changed && (pixelLoaded || gaLoaded)) window.location.reload();
		}
	}

	void CookieConsent.run({
		revision: REVISION,
		onConsent: () => sync({ changed: false }),
		onChange: () => sync({ changed: true }),
		guiOptions: {
			consentModal: {
				layout: "box inline",
				position: "bottom left",
				flipButtons: true,
				equalWeightButtons: true,
			},
		},
		categories: {
			necessary: { enabled: true, readOnly: true },
			[ADS]: {
				autoClear: { cookies: [{ name: /^_fb[pc]$/ }, { name: /^_ga(_.*)?$/ }] },
			},
		},
		language: {
			default: "nl",
			translations: {
				nl: {
					consentModal: {
						title: "Helpt u ons de website en onze campagnes te verbeteren?",
						description:
							'Met uw toestemming gebruiken we hiervoor cookies van Google Analytics en Meta. <a href="/privacy#cookies">Privacyverklaring</a>',
						acceptAllBtn: "Accepteren",
						acceptNecessaryBtn: "Alleen noodzakelijk",
					},
					preferencesModal: { sections: [] },
				},
			},
		},
	}).then(() => {
		// Oude Meta-cookies zonder toestemming meteen opruimen.
		if (!CookieConsent.acceptedCategory(ADS)) clearAds();
	});
});
