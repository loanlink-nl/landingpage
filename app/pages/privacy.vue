<template>
	<div>
		<TheNavbar />
		<div class="mx-auto max-w-5xl px-4 py-8 flex flex-col gap-16">
			<article class="flex flex-col gap-6 max-w-3xl privacy">
				<h1 class="text-4xl font-bold">Privacyverklaring</h1>
				<p class="text-muted">Laatst bijgewerkt: {{ lastUpdated }}</p>

				<section>
					<h2>Wie zijn wij?</h2>
					<p>
						{{ company.tradeName }} is een handelsnaam van
						{{ company.legalName }}, {{ company.street }},
						{{ company.postalCode }} {{ company.city }} (KvK {{ company.kvk }}).
						Wij zijn verantwoordelijk voor de verwerking van persoonsgegevens
						via deze website. Contact:
						<a :href="`mailto:${company.email}`">{{ company.email }}</a> of
						<a :href="company.phoneHref">{{ company.phoneDisplay }}</a
						>.
					</p>
					<p>
						Deze verklaring gaat over de website loanlink.nl en over
						<a href="#maak-kennis">Adviseur vinden (Maak kennis)</a>. Gebruiken
						hypotheekadviseurs de LoanLink-app voor gegevens van hun klanten,
						dan is de adviseur verantwoordelijk en is LoanLink verwerker. Die
						afspraken leggen we vast in een verwerkersovereenkomst; vraag die op
						via <a :href="`mailto:${company.email}`">{{ company.email }}</a
						>.
					</p>
				</section>

				<section>
					<h2>Welke gegevens, waarom en hoe lang?</h2>
					<table>
						<thead>
							<tr>
								<th>Gegevens</th>
								<th>Doel</th>
								<th>Grondslag</th>
								<th>Bewaartermijn</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>
									Websitebezoek: bezochte pagina's, klikken, verwijzende
									website, browser- en apparaattype. Uw IP-adres sturen we niet
									door naar onze analysedienst.
								</td>
								<td>Bezoekstatistieken om de website te verbeteren</td>
								<td>Gerechtvaardigd belang</td>
								<td>Maximaal 12 maanden</td>
							</tr>
							<tr>
								<td>
									Alleen met uw toestemming: bezochte pagina's, browser- en
									apparaatgegevens, uw IP-adres en een cookie-ID, via de
									Meta-pixel
								</td>
								<td>
									Meten welke advertenties op Facebook en Instagram werken
								</td>
								<td>Toestemming</td>
								<td>
									De cookies <code>_fbp</code> en <code>_fbc</code> vervallen na
									90 dagen; wat Meta zelf bewaart, staat in het privacybeleid
									van Meta
								</td>
							</tr>
							<tr>
								<td>
									Alleen met uw toestemming: bezochte pagina's, klikken,
									verwijzende website, browser- en apparaatgegevens en een
									cookie-ID, via Google Analytics
								</td>
								<td>Bezoekstatistieken om de website te verbeteren</td>
								<td>Toestemming</td>
								<td>
									De cookies <code>_ga</code> en <code>_ga_…</code> vervallen na
									13 maanden; de gegevens in Google Analytics bewaren we
									maximaal 14 maanden
								</td>
							</tr>
							<tr>
								<td>
									Contact per e-mail, telefoon of het contactformulier op de
									website: naam, contactgegevens en de inhoud van uw bericht.
									Een bericht via het formulier sturen we als e-mail naar ons
									eigen adres (via Postmark); de website bewaart het zelf niet
								</td>
								<td>Uw vraag beantwoorden, een demo plannen</td>
								<td>Gerechtvaardigd belang</td>
								<td>Maximaal 2 jaar na het laatste contact</td>
							</tr>
							<tr>
								<td>
									Aanmelden voor de app: de gegevens die u bij aanmelding invult
								</td>
								<td>Uw account aanmaken en de dienst leveren</td>
								<td>Uitvoering van de overeenkomst</td>
								<td>
									Zolang uw account bestaat; factuurgegevens 7 jaar (wettelijke
									bewaarplicht)
								</td>
							</tr>
							<tr>
								<td>
									Feedback van testers op onze proefversie (niet op
									loanlink.nl): de getypte of ingesproken tekst, uw naam, en
									welke pagina, welk onderdeel en welke schermgrootte u bekeek.
									Bij inspreken gaat het geluid alleen tijdens het inspreken
									naar Speechmatics (EU) om er tekst van te maken; wij bewaren
									geen geluid
								</td>
								<td>De website verbeteren voordat een versie live gaat</td>
								<td>Gerechtvaardigd belang</td>
								<td>Tot de feedback is verwerkt, maximaal 1 jaar</td>
							</tr>
						</tbody>
					</table>
				</section>

				<section>
					<h2>Met wie delen we gegevens?</h2>
					<p>
						We verkopen geen gegevens. We schakelen leveranciers in die gegevens
						namens ons verwerken: PostHog (bezoekstatistieken, servers in de
						EU), Cloudflare (beveiliging en snelheid van de website; verwerkt
						daarvoor technisch uw IP-adres; met Cloudflare Web Analytics meten
						we ook hoe snel pagina's laden en hoe vaak ze bezocht worden, zonder
						cookies), GitHub (bewaart feedback van testers op de proefversie als
						melding voor ons ontwikkelteam), Speechmatics (zet ingesproken
						feedback op de proefversie om in tekst, servers in de EU), Postmark
						(bezorgt berichten uit het contactformulier als e-mail bij ons) en
						onze hosting- en e-mailleveranciers. Met hen hebben we
						verwerkersafspraken. Verwerkt een leverancier gegevens buiten de
						Europese Economische Ruimte, dan zorgen we voor passende waarborgen,
						zoals de modelcontractbepalingen van de Europese Commissie.
					</p>
					<p>
						Geeft u in de cookiebanner toestemming, dan plaatsen we de
						Meta-pixel van Meta Platforms Ireland Ltd. (Facebook, Instagram).
						Voor het verzamelen en doorgeven van deze gegevens zijn wij en Meta
						samen verantwoordelijk. Wat Meta daarna met de gegevens doet, valt
						onder het
						<a
							href="https://www.facebook.com/privacy/policy"
							target="_blank"
							rel="noopener"
							>privacybeleid van Meta</a
						>. De afspraken tussen ons en Meta staan in het
						<a
							href="https://www.facebook.com/legal/controller_addendum"
							target="_blank"
							rel="noopener"
							>Controller Addendum van Meta</a
						>: wij zijn verantwoordelijk voor het verzamelen en doorgeven via
						onze website, Meta voor de verwerking daarna. U kunt uw rechten bij
						ons en bij Meta uitoefenen. Meta kan gegevens doorgeven naar de
						Verenigde Staten; Meta valt daarvoor onder het EU-VS Data Privacy
						Framework.
					</p>
					<p>
						Geeft u toestemming, dan gebruiken we ook Google Analytics van
						Google Ireland Ltd. Google verwerkt die gegevens namens ons, volgens
						de verwerkersvoorwaarden van Google. We delen ze niet met andere
						Google-diensten, gebruiken ze niet voor advertenties en zetten
						Google-signalen uit. Google kan gegevens doorgeven naar de Verenigde
						Staten; Google valt daarvoor onder het EU-VS Data Privacy Framework.
					</p>
					<p>
						De rekenhulp op de homepage rekent alleen in uw browser. Wat u daar
						invult, versturen of bewaren we niet.
					</p>
				</section>

				<section id="maak-kennis">
					<h2>Adviseur vinden (Maak kennis)</h2>
					<p>
						Zoeken kan zonder gegevens: wat u aanklikt, blijft op uw eigen
						apparaat tot u een adviseur kiest en uw vraag verstuurt. Dan
						ontvangen we uw naam, e-mailadres, eventueel uw telefoonnummer, uw
						provincie, uw wensen en eventueel een tijd om kennis te maken. Wij
						vragen niet naar uw inkomen, schulden of BSN. Een taal die u
						aanklikt, gebruiken we alleen om een passende adviseur te tonen en
						door te geven aan de adviseur die u kiest.
					</p>
					<p>
						We gebruiken dit om uw vraag bij die adviseur te brengen, om u
						daarover te mailen en om misbruik tegen te gaan; daarvoor bewaren we
						kort een versleutelde vorm van uw IP-adres en e-mailadres. De
						grondslag is uw verzoek om u met de adviseur in contact te brengen
						(stappen vóór een overeenkomst) en, tegen misbruik, ons
						gerechtvaardigd belang.
					</p>
					<p>
						Een kantoor ziet niets tot u per mail bevestigt. Daarna zien alleen
						de gekozen adviseur en de beheerder van dat kantoor uw vraag;
						vertrekt de adviseur voor het antwoord, dan kan een collega van
						hetzelfde kantoor die overnemen. Vanaf uw bevestiging is het kantoor
						zelf verantwoordelijk voor wat het met uw gegevens doet, en geldt
						ook de privacyverklaring van dat kantoor. Neemt de adviseur u aan,
						dan maken we uw account en dossier en verwerken we die in opdracht
						van het kantoor. Met elke vraag kunt u bij ons terecht; zo nodig
						zetten we die door. Tot de adviseur u aanneemt, kunt u uw vraag
						intrekken via de link in onze e-mail.
					</p>
					<table>
						<thead>
							<tr>
								<th>Wat er gebeurt</th>
								<th>Wanneer uw gegevens weg zijn</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>U bevestigt niet</td>
								<td>Na 24 uur</td>
							</tr>
							<tr>
								<td>U trekt uw vraag in</td>
								<td>Meteen</td>
							</tr>
							<tr>
								<td>De adviseur wijst af of antwoordt niet binnen 7 dagen</td>
								<td>
									Naam en telefoon meteen, e-mailadres binnen ongeveer een dag
								</td>
							</tr>
							<tr>
								<td>U heeft al een account</td>
								<td>Binnen ongeveer een dag</td>
							</tr>
							<tr>
								<td>De rest van een vraag die niet doorging</td>
								<td>Na 30 dagen</td>
							</tr>
							<tr>
								<td>De adviseur neemt u aan</td>
								<td>
									Uw gegevens staan dan in het dossier van het kantoor. Wensen
									en provincie wissen we bij Adviseur vinden na 30 dagen. Het
									bewijs van uw akkoord (welke tekst, wanneer, welk kantoor)
									bewaren we 5 jaar.
								</td>
							</tr>
							<tr>
								<td>Een afspraak in de agenda</td>
								<td>
									Gaat die niet door, dan halen we uw naam en e-mailadres daar
									weg. Ging die door, dan wissen we haar 12 maanden na afloop.
								</td>
							</tr>
							<tr>
								<td>Reservekopieën</td>
								<td>Daarin kunnen gegevens nog hooguit 12 maanden staan</td>
							</tr>
						</tbody>
					</table>
					<p>
						Hiervoor gebruiken we Railway en Microsoft Azure (hosting en opslag
						in de EU), Google Firebase (inloggen), Postmark (e-mail, Verenigde
						Staten), Cloudflare (webverkeer) en PostHog en Sentry (meting en
						foutmeldingen, zonder cookies en zonder schermopname). Verwerkt een
						leverancier gegevens buiten de Europese Economische Ruimte, dan
						zorgen we voor passende waarborgen. Kiest u een online kennismaking,
						dan gebruikt het kantoor zijn eigen videodienst. Wij verkopen uw
						gegevens niet en gebruiken in deze stap geen AI.
					</p>
				</section>

				<section id="cookies">
					<h2>Cookies</h2>
					<p>
						Bij uw eerste bezoek vragen we in een banner of u cookies van Google
						Analytics en Meta toestaat. Kiest u "Alleen noodzakelijk", dan werkt
						de website precies hetzelfde en plaatsen we alleen een cookie die uw
						keuze onthoudt (<code>cc_cookie</code>, 6 maanden). Kiest u
						"Accepteren", dan plaatsen we daarnaast de Meta-pixel met de cookie
						<code>_fbp</code> en, als u via een advertentie binnenkomt,
						<code>_fbc</code> (beide 90 dagen), en Google Analytics met de
						cookies <code>_ga</code> en <code>_ga_…</code> (13 maanden). Meta
						kan daarbij ook eigen cookies op domeinen van Meta lezen; die vallen
						onder het beleid van Meta. U kunt uw keuze altijd wijzigen via
						"Cookie-instellingen" onderaan elke pagina; trekt u uw toestemming
						in, dan verwijderen we de cookies van Meta en Google op onze website
						en laden de pixel en Google Analytics niet meer.
					</p>
					<p>
						Zonder uw toestemming werken onze bezoekstatistieken zonder cookies
						en zonder opslag in uw browser: we herkennen u niet bij een volgend
						bezoek, en we sturen geen cookies of IP-adres door naar onze
						analysedienst. Daarvoor vragen we daarom geen toestemming.
					</p>
					<p>
						Bent u ingelogd in de LoanLink-app, dan leest de website één
						functionele cookie van de app (<code>isLoggedIn</code>) om de knop
						"Ga naar de app" te tonen. Die cookie is nodig voor die functie en
						wordt niet voor tracking gebruikt.
					</p>
				</section>

				<section>
					<h2>Uw rechten</h2>
					<p>
						U kunt ons vragen om inzage, correctie, verwijdering, beperking of
						overdracht van uw gegevens, en u kunt bezwaar maken tegen verwerking
						op basis van gerechtvaardigd belang. Mail naar
						<a :href="`mailto:${company.email}`">{{ company.email }}</a
						>; we reageren binnen een maand.
					</p>
					<p>
						Bent u niet tevreden over hoe wij met uw gegevens omgaan, dan kunt u
						een klacht indienen bij de
						<a
							href="https://autoriteitpersoonsgegevens.nl"
							target="_blank"
							rel="noopener"
						>
							Autoriteit Persoonsgegevens</a
						>.
					</p>
				</section>

				<section>
					<h2>Beveiliging</h2>
					<p>
						De website werkt alleen via een versleutelde verbinding (HTTPS).
						Toegang tot gegevens is beperkt tot medewerkers die die toegang
						nodig hebben.
					</p>
				</section>

				<section>
					<h2>Wijzigingen</h2>
					<p>
						We passen deze verklaring aan als onze verwerkingen veranderen.
						Bovenaan staat de datum van de laatste wijziging.
					</p>
				</section>
			</article>

			<TheFooter />
		</div>
	</div>
</template>

<script setup lang="ts">
const lastUpdated = "28 december 2026";

useSeoMeta({
	title: "Privacyverklaring",
	description:
		"Hoe LoanLink omgaat met persoonsgegevens en cookies op loanlink.nl.",
});
</script>

<style scoped>
.privacy h2 {
	font-size: 1.5rem;
	font-weight: 700;
	margin-bottom: 0.5rem;
}
.privacy p {
	margin-bottom: 0.75rem;
}
.privacy a {
	color: var(--ui-primary);
	text-decoration: underline;
}
.privacy table {
	width: 100%;
	border-collapse: collapse;
	font-size: 0.9rem;
	display: block;
	overflow-x: auto;
}
.privacy th,
.privacy td {
	border: 1px solid var(--color-gray-200);
	padding: 0.5rem;
	text-align: left;
	vertical-align: top;
}
.privacy th {
	background: var(--color-gray-50);
}
</style>
