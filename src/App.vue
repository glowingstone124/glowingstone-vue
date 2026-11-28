<template>
	<div class="md-app">
		<AppNav />
		<div class="md-content-shell">
			<main class="main-frame">
				<router-view v-slot="{ Component }">
					<transition name="md-page" mode="out-in">
						<component :is="Component" />
					</transition>
				</router-view>
			</main>
			<AppFooter Footermsg="Glowingstone Blog" />
		</div>
	</div>
</template>

<script>
import AppNav from './components/Nav.vue';
import AppFooter from './components/Footer.vue';

export default {
	name: 'AppRoot',
	components: {
		AppNav,
		AppFooter,
	},
};
</script>

<style>
@import "@/css/main.css";

.md-app {
	min-height: 100vh;
	display: flex;
	background-color: var(--md-sys-color-surface);
	color: var(--md-sys-color-on-surface);
}

.md-content-shell {
	flex: 1;
	min-width: 0;
	min-height: 100vh;
	margin-left: var(--md-rail-width, 88px);
	background-color: var(--md-sys-color-surface);
	display: flex;
	flex-direction: column;
}

.main-frame {
	position: relative;
	flex: 1;
	width: 100%;
	padding-top: 24px;
	padding-bottom: 56px;
}

@media screen and (max-width: 959px) {
	.md-content-shell {
		margin-left: 0;
		padding-top: var(--md-topbar-height, 64px);
	}
	.main-frame {
		padding-top: 16px;
		padding-bottom: 40px;
	}
}

/* Material Design 3 Emphasized Page Transitions */
.md-page-enter-active,
.md-page-leave-active {
	transition: opacity 220ms var(--md-easing-emphasized),
		transform 220ms var(--md-easing-emphasized);
}

.md-page-enter-from {
	opacity: 0;
	transform: translateY(8px);
}

.md-page-leave-to {
	opacity: 0;
	transform: translateY(-8px);
}
</style>
