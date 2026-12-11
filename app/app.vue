<template>
	<UApp>
		<NuxtPage />
		<!-- Alleen op de proefversie (FEEDBACK_KNOP=1 bij de build), nooit op loanlink.nl. -->
		<ClientOnly v-if="feedbackKnop"><FeedbackKnop /></ClientOnly>
	</UApp>
</template>

<script setup lang="ts">
// Versie-kenmerk voor de live-controle (welke commit draait er live?)
const { commitSha, feedbackKnop } = useRuntimeConfig().public;
useHead({
	meta: [{ name: "x-commit", content: (commitSha as string) || "onbekend" }],
});
</script>
