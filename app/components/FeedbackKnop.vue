<script setup lang="ts">
// Feedbackknop voor testers op de proefversie (alleen als FEEDBACK_KNOP=1 bij de build).
// Zelfde opzet als de feedbackknop van de cockpit (mono SPEC-271), ook met inspreken.
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { FEEDBACK_MAX_TEKENS, FEEDBACK_TEKST as T } from "~/utils/feedback";
import { spraakMogelijk, startSpraak, type Spraakopname } from "~/utils/spraak";

type Context = {
	pad: string;
	sectie: string;
	venster: string;
	versie: string;
	weergave: string;
};

const route = useRoute();
const { commitSha } = useRuntimeConfig().public;

const open = ref(false);
const context = ref<Context | null>(null);
const feedback = ref("");
const naam = ref("");
const valstrik = ref("");
const bezig = ref(false);
const fout = ref<string | null>(null);
const verstuurd = ref<number | null>(null);
const eersteVeld = ref<HTMLTextAreaElement | null>(null);
const knop = ref<HTMLButtonElement | null>(null);
const dialoog = ref<HTMLElement | null>(null);
const sluitKnop = ref<HTMLButtonElement | null>(null);
const kanInspreken = ref(false);
const opname = ref<Spraakopname | null>(null);
const startend = ref(false);
const tussentekst = ref("");
let startAfbreken: AbortController | null = null;
// De afronding van de laatste opname: versturen wacht hierop, ook na een losse klik op Stop.
let afronding: Promise<void> = Promise.resolve();
const FOCUSBAAR =
	'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), summary, [tabindex]:not([tabindex="-1"])';

/** Zolang de dialoog open is, is de rest van de site (#__nuxt) onbereikbaar. */
watch(open, (aan) => {
	document.getElementById("__nuxt")?.toggleAttribute("inert", aan);
});
/** Esc sluit ook als de focus net buiten de dialoog staat (bijv. na versturen). */
function opToets(event: KeyboardEvent) {
	if (open.value && event.key === "Escape") sluit();
}
onMounted(() => {
	window.addEventListener("keydown", opToets);
	kanInspreken.value = spraakMogelijk();
});
onBeforeUnmount(() => {
	window.removeEventListener("keydown", opToets);
	void stopOpname();
	document.getElementById("__nuxt")?.removeAttribute("inert");
});

/** Tab en Shift+Tab blijven binnen de dialoog. */
function houdFocusBinnen(event: KeyboardEvent) {
	if (event.key !== "Tab" || !dialoog.value) return;
	const focusbaar = [...dialoog.value.querySelectorAll<HTMLElement>(FOCUSBAAR)];
	const eerste = focusbaar.at(0);
	const laatste = focusbaar.at(-1);
	if (!eerste || !laatste) return;
	const binnen = dialoog.value.contains(document.activeElement);
	if (event.shiftKey && (document.activeElement === eerste || !binnen)) {
		event.preventDefault();
		laatste.focus();
	} else if (
		!event.shiftKey &&
		(document.activeElement === laatste || !binnen)
	) {
		event.preventDefault();
		eerste.focus();
	}
}

/** Het onderdeel (section met id) dat midden in beeld staat. */
function zichtbareSectie(): string {
	const midden = document.elementFromPoint(
		window.innerWidth / 2,
		window.innerHeight / 2
	);
	const id = midden?.closest("section[id]")?.id ?? "";
	return /^[A-Za-z0-9_-]{1,60}$/.test(id) ? id : "";
}

/** Welke weergave de tester ziet: de adviseurssite of de Woonstart-weergave (zelfde pad). */
function zichtbareWeergave(): string {
	const consument = document.getElementById("consumer-view");
	if (consument && !consument.hidden) return "woonstart";
	return document.getElementById("advisor-view") ? "adviseur" : "";
}

async function openDialoog() {
	// Loopt er nog een verzending, dan dezelfde melding weer tonen (niet leegmaken):
	// het antwoord hoort bij deze melding en mag geen nieuwe overschrijven.
	if (bezig.value) {
		open.value = true;
		await nextTick();
		eersteVeld.value?.focus();
		return;
	}
	context.value = {
		pad: /^\/[A-Za-z0-9/_.-]{0,199}$/.test(route.path) ? route.path : "/",
		sectie: zichtbareSectie(),
		weergave: zichtbareWeergave(),
		venster: `${window.innerWidth}x${window.innerHeight}`,
		versie: /^[0-9a-f]{1,40}$/.test(String(commitSha)) ? String(commitSha) : "",
	};
	feedback.value = "";
	fout.value = null;
	verstuurd.value = null;
	open.value = true;
	await nextTick();
	eersteVeld.value?.focus();
}

function voegToe(stuk: string) {
	const huidig = feedback.value;
	feedback.value = (huidig && !/\s$/.test(huidig) ? `${huidig} ${stuk}` : `${huidig}${stuk}`).slice(
		0,
		FEEDBACK_MAX_TEKENS
	);
}

/** Stopt ook een opname die nog aan het opstarten is (microfoon meteen dicht). */
async function stopOpname() {
	startAfbreken?.abort();
	startAfbreken = null;
	const lopend = opname.value;
	opname.value = null;
	tussentekst.value = "";
	if (lopend) afronding = lopend.stop().catch(() => {});
	await afronding;
}

async function wisselOpname() {
	if (opname.value || startend.value) {
		await stopOpname();
		return;
	}
	startend.value = true;
	fout.value = null;
	const afbreken = new AbortController();
	startAfbreken = afbreken;
	try {
		const { sleutel } = await $fetch<{ sleutel: string }>("/api/feedback/spraaktoken", {
			signal: afbreken.signal,
		});
		const nieuw = await startSpraak(
			sleutel,
			{
				opTekst: voegToe,
				opTussentekst: (t) => (tussentekst.value = t),
				opWeggevallen: () => {
					opname.value = null;
					tussentekst.value = "";
				},
			},
			afbreken.signal
		);
		if (afbreken.signal.aborted) {
			await nieuw.stop();
			return;
		}
		opname.value = nieuw;
	} catch (oorzaak) {
		if (afbreken.signal.aborted) return;
		const naam = (oorzaak as { name?: string }).name;
		fout.value = naam === "NotAllowedError" ? T.geenMicrofoon : T.inspreekFout;
	} finally {
		if (startAfbreken === afbreken) startAfbreken = null;
		startend.value = false;
	}
}

function sluit() {
	void stopOpname();
	open.value = false;
	void nextTick(() => knop.value?.focus());
}

async function verstuur() {
	if (!context.value || bezig.value) return;
	// Meteen bezig: ook tijdens het afronden van de spraak telt een tweede klik niet.
	bezig.value = true;
	await stopOpname();
	if (!feedback.value.trim() || !naam.value.trim()) {
		fout.value = T.beideVelden;
		bezig.value = false;
		return;
	}
	fout.value = null;
	try {
		const antwoord = await $fetch<{ nummer: number }>("/api/feedback", {
			method: "POST",
			body: {
				...context.value,
				feedback: feedback.value.trim(),
				naam: naam.value.trim(),
				website: valstrik.value,
			},
		});
		verstuurd.value = antwoord.nummer;
		await nextTick();
		sluitKnop.value?.focus();
	} catch (oorzaak) {
		const status = (oorzaak as { statusCode?: number }).statusCode;
		fout.value =
			status === 422 ? T.privacy : status === 429 ? T.teVaak : T.mislukt;
	} finally {
		bezig.value = false;
	}
}
</script>

<template>
	<div class="ll-feedback">
		<button
			ref="knop"
			type="button"
			class="ll-feedback-knop"
			aria-haspopup="dialog"
			data-test="feedback-knop"
			@click="openDialoog"
		>
			{{ T.knop }}
		</button>
		<Teleport to="body">
			<div
				v-if="open"
				class="ll-feedback-laag"
				data-test="feedback-laag"
				@click.self="sluit"
				@keydown="houdFocusBinnen"
			>
				<section
					ref="dialoog"
					class="ll-feedback-dialoog"
					role="dialog"
					aria-modal="true"
					aria-labelledby="ll-feedback-titel"
				>
					<h2 id="ll-feedback-titel">{{ T.titel }}</h2>
					<template v-if="verstuurd !== null">
						<p data-test="feedback-bedankt">{{ T.bedankt(verstuurd) }}</p>
						<div class="ll-feedback-knoppen">
							<button
								ref="sluitKnop"
								type="button"
								class="ll-primair"
								@click="sluit"
							>
								{{ T.sluiten }}
							</button>
						</div>
					</template>
					<form v-else novalidate @submit.prevent="verstuur">
						<p class="ll-klein">{{ T.uitleg }}</p>
						<label for="ll-fb-tekst">{{ T.feedback }}</label>
						<textarea
							id="ll-fb-tekst"
							ref="eersteVeld"
							v-model="feedback"
							rows="5"
							:maxlength="FEEDBACK_MAX_TEKENS"
							:readonly="bezig"
							data-test="feedback-tekst"
						/>
						<p
							v-if="opname && tussentekst"
							class="ll-klein ll-tussentekst"
							aria-live="polite"
						>
							{{ tussentekst }}
						</p>
						<div v-if="kanInspreken">
							<button
								type="button"
								class="ll-secundair"
								:aria-pressed="opname !== null"
								:disabled="bezig || startend"
								data-test="feedback-inspreken"
								@click="wisselOpname"
							>
								{{ opname ? T.stopInspreken : T.inspreken }}
							</button>
						</div>
						<p v-if="opname" class="ll-klein" role="status">{{ T.luistert }}</p>
						<label for="ll-fb-naam">{{ T.naam }}</label>
						<input
							id="ll-fb-naam"
							v-model="naam"
							type="text"
							maxlength="60"
							autocomplete="name"
							required
							data-test="feedback-naam"
						/>
						<input
							v-model="valstrik"
							class="ll-verborgen"
							type="text"
							name="website"
							tabindex="-1"
							autocomplete="off"
							aria-hidden="true"
						/>
						<p
							v-if="fout"
							role="alert"
							class="ll-fout"
							data-test="feedback-fout"
						>
							{{ fout }}
						</p>
						<details v-if="context" class="ll-klein">
							<summary>{{ T.meegestuurd }}</summary>
							<p>
								Pagina {{ context.pad
								}}<span v-if="context.weergave"
									>, weergave {{ context.weergave }}</span
								><span v-if="context.sectie"
									>, onderdeel {{ context.sectie }}</span
								>, venster {{ context.venster }}.
							</p>
						</details>
						<div class="ll-feedback-knoppen">
							<button type="button" class="ll-secundair" @click="sluit">
								{{ T.annuleren }}
							</button>
							<button
								type="submit"
								class="ll-primair"
								:disabled="bezig"
								data-test="feedback-versturen"
							>
								{{ bezig ? T.bezig : T.versturen }}
							</button>
						</div>
					</form>
				</section>
			</div>
		</Teleport>
	</div>
</template>

<style scoped>
.ll-feedback {
	font-family: inherit;
	color: #241338;
}
.ll-feedback-knop {
	position: fixed;
	left: 1rem;
	bottom: 1rem;
	z-index: 9000;
	padding: 0.6rem 1rem;
	border-radius: 999px;
	border: 0;
	background: #7a2be0;
	color: #fff;
	font-weight: 700;
	box-shadow: 0 6px 20px rgb(62 33 100 / 30%);
	cursor: pointer;
}
.ll-feedback-laag {
	position: fixed;
	inset: 0;
	z-index: 9001;
	display: grid;
	place-items: center;
	padding: 1rem;
	background: rgb(36 19 56 / 45%);
}
.ll-feedback-dialoog {
	width: min(34rem, 100%);
	max-height: calc(100dvh - 2rem);
	overflow-y: auto;
	background: #fff;
	border-radius: 16px;
	padding: 1.25rem;
	box-shadow: 0 20px 50px rgb(36 19 56 / 30%);
}
.ll-feedback-dialoog h2 {
	font-size: 1.2rem;
	font-weight: 700;
	margin: 0 0 0.5rem;
}
.ll-feedback-dialoog form {
	display: grid;
	gap: 0.4rem;
}
.ll-feedback-dialoog label {
	font-weight: 700;
	margin-top: 0.4rem;
}
.ll-feedback-dialoog textarea,
.ll-feedback-dialoog input {
	width: 100%;
	border: 1px solid #e8e1ef;
	border-radius: 10px;
	padding: 0.5rem;
	font: inherit;
}
.ll-klein {
	font-size: 0.875rem;
	color: #6d5f86;
}
.ll-fout {
	color: #b42318;
	font-weight: 700;
	font-size: 0.875rem;
}
.ll-tussentekst {
	font-style: italic;
}
.ll-verborgen {
	position: absolute;
	left: -9999px;
	width: 1px;
	height: 1px;
}
.ll-feedback-knoppen {
	display: flex;
	justify-content: flex-end;
	gap: 0.5rem;
	margin-top: 0.75rem;
}
.ll-primair,
.ll-secundair {
	padding: 0.55rem 1rem;
	border-radius: 999px;
	font-weight: 700;
	cursor: pointer;
}
.ll-primair {
	background: #7a2be0;
	color: #fff;
	border: 0;
}
.ll-primair:disabled {
	opacity: 0.6;
}
.ll-secundair {
	background: #fff;
	color: #3e2164;
	border: 1px solid #e8e1ef;
}
</style>
