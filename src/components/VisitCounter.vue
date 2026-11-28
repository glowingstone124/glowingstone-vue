<script setup>
import { onMounted, ref } from "vue";

let visitCount = ref(0);

async function incrementVisitCount(){
	try {
		const response = await fetch("https://blog-visit-counter.hanserofficial.workers.dev/increment", {});
		if (!response.ok) {
			throw new Error(`Failed to fetch visit count: ${response.statusText}`);
		}
	} catch (error) {
		console.error("Error:", error);
	}
}

async function fetchVisitCount(){
	try {
		const response = await fetch("https://blog-visit-counter.hanserofficial.workers.dev/count", {});
		if (!response.ok) {
			throw new Error(`Failed to fetch visit count: ${response.statusText}`);
		}
		const data = await response.json();
		visitCount.value = data.visit_count;
	} catch (error) {
		console.error("Error:", error);
	}
}

onMounted(() => {
	fetchVisitCount();
	incrementVisitCount();
});
</script>

<template>
	<div class="counter-wrap">
		<span class="md-assist-chip counter-chip">
			<span class="live-dot" aria-hidden="true"></span>
			<span>累计浏览人次: {{ visitCount || '...' }}</span>
		</span>
	</div>
</template>

<style scoped>
.counter-wrap {
	text-align: center;
	padding: 24px 0 8px;
}

.counter-chip {
	background-color: var(--md-sys-color-surface-container-high);
	color: var(--md-sys-color-on-surface-variant);
	border: none;
	border-radius: var(--md-shape-full);
}

.live-dot {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background-color: var(--md-sys-color-primary);
}
</style>
