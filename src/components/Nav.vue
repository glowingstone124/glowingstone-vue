<template>
	<div class="md-nav-root">
		<!-- Desktop Navigation Rail (>= 960px) -->
		<aside class="md-nav-rail" aria-label="主导航">
			<div class="rail-top">
				<router-link to="/" class="rail-avatar-link" title="Glowingstone 首页">
					<img
						src="https://avatars.githubusercontent.com/u/163746181"
						alt="Glowingstone"
						class="rail-avatar"
					/>
				</router-link>

				<button
					class="md-fab rail-search-fab"
					type="button"
					title="搜索文章"
					aria-label="搜索文章"
					@click="openSearchModal"
				>
					<span class="md-icon" aria-hidden="true">search</span>
				</button>
			</div>

			<nav class="rail-destinations">
				<router-link
					v-for="item in navItems"
					:key="item.path"
					:to="item.path"
					class="rail-item"
					:class="{ active: isRouteActive(item.path) }"
				>
					<span class="rail-indicator md-state-layer">
						<span
							class="md-icon"
							:class="{ filled: isRouteActive(item.path) }"
							aria-hidden="true"
						>
							{{ item.icon }}
						</span>
					</span>
					<span class="rail-label md-label-medium">{{ item.name }}</span>
				</router-link>
			</nav>

			<div class="rail-bottom">
				<div class="palette-anchor" ref="railPaletteAnchor">
					<button
						type="button"
						class="md-icon-btn"
						title="切换 Material You 主题色"
						aria-label="切换主题色"
						@click.stop="paletteMenuOpen = !paletteMenuOpen"
					>
						<span class="md-icon" aria-hidden="true">palette</span>
					</button>
				</div>

				<button
					type="button"
					class="md-icon-btn"
					:title="darkModeActive ? '切换到浅色模式' : '切换到深色模式'"
					:aria-label="darkModeActive ? '切换到浅色模式' : '切换到深色模式'"
					@click="handleToggleMode"
				>
					<span class="md-icon" aria-hidden="true">
						{{ darkModeActive ? 'light_mode' : 'dark_mode' }}
					</span>
				</button>
			</div>
		</aside>

		<!-- Mobile Top App Bar (< 960px) -->
		<header class="md-top-app-bar" :class="{ scrolled: isScrolled }">
			<div class="topbar-leading">
				<button
					class="md-icon-btn"
					type="button"
					aria-label="打开导航菜单"
					@click="mobileMenuOpen = true"
				>
					<span class="md-icon" aria-hidden="true">menu</span>
				</button>
				<router-link to="/" class="topbar-title md-title-large">
					Glowingstone
				</router-link>
			</div>

			<div class="topbar-actions">
				<button
					class="md-icon-btn"
					type="button"
					aria-label="切换主题色"
					@click.stop="paletteMenuOpen = !paletteMenuOpen"
				>
					<span class="md-icon" aria-hidden="true">palette</span>
				</button>
				<button
					class="md-icon-btn"
					type="button"
					:aria-label="darkModeActive ? '切换到浅色模式' : '切换到深色模式'"
					@click="handleToggleMode"
				>
					<span class="md-icon" aria-hidden="true">
						{{ darkModeActive ? 'light_mode' : 'dark_mode' }}
					</span>
				</button>
				<button
					class="md-icon-btn"
					type="button"
					aria-label="搜索文章"
					@click="openSearchModal"
				>
					<span class="md-icon" aria-hidden="true">search</span>
				</button>
			</div>
		</header>

		<!-- Material You Palette Picker Menu -->
		<transition name="md-scrim">
			<div
				v-if="paletteMenuOpen"
				class="md-palette-popover"
				role="menu"
				aria-label="Material You 主题色"
				@click.stop
			>
				<div class="palette-menu-title md-label-large">主题配色</div>
				<div class="palette-swatch-list">
					<button
						v-for="pal in palettes"
						:key="pal.id"
						type="button"
						class="md-chip palette-chip"
						:class="{ selected: currentPalette === pal.id }"
						@click="selectPalette(pal.id)"
					>
						<span class="swatch-dot" :style="{ backgroundColor: pal.swatch }"></span>
						<span>{{ pal.label }}</span>
						<span v-if="currentPalette === pal.id" class="md-icon sm" aria-hidden="true">check</span>
					</button>
				</div>
			</div>
		</transition>

		<!-- Mobile Modal Navigation Drawer -->
		<transition name="md-scrim">
			<div
				v-if="mobileMenuOpen"
				class="md-drawer-scrim"
				@click.self="mobileMenuOpen = false"
			>
				<aside class="md-nav-drawer" aria-label="移动端导航">
					<div class="drawer-header">
						<div class="drawer-brand">
							<img
								src="https://avatars.githubusercontent.com/u/163746181"
								alt="Glowingstone"
								class="drawer-avatar"
							/>
							<span class="md-title-large drawer-name">Glowingstone</span>
						</div>
						<button
							class="md-icon-btn"
							type="button"
							aria-label="关闭导航菜单"
							@click="mobileMenuOpen = false"
						>
							<span class="md-icon" aria-hidden="true">close</span>
						</button>
					</div>

					<div class="drawer-search-wrap">
						<div class="md-search-bar drawer-search-bar">
							<span class="md-icon sm" aria-hidden="true">search</span>
							<input
								v-model="searchQuery"
								type="text"
								placeholder="搜索文章..."
								@keydown.enter="handleSearch"
							/>
						</div>
					</div>

					<hr class="md-divider" />

					<nav class="drawer-list">
						<router-link
							v-for="item in navItems"
							:key="'m-' + item.path"
							:to="item.path"
							class="drawer-item md-state-layer"
							:class="{ active: isRouteActive(item.path) }"
							@click="mobileMenuOpen = false"
						>
							<span
								class="md-icon"
								:class="{ filled: isRouteActive(item.path) }"
								aria-hidden="true"
							>
								{{ item.icon }}
							</span>
							<span class="md-label-large">{{ item.name }}</span>
						</router-link>
					</nav>
				</aside>
			</div>
		</transition>

		<!-- M3 Search Overlay Modal -->
		<transition name="md-scrim">
			<div
				v-if="searchModalOpen"
				class="md-search-scrim"
				@click.self="searchModalOpen = false"
			>
				<div class="md-search-dialog">
					<div class="md-search-bar modal-search-bar">
						<span class="md-icon" aria-hidden="true">search</span>
						<input
							ref="modalSearchInput"
							v-model="searchQuery"
							type="text"
							placeholder="搜索文章标题、摘要或关键词..."
							@keydown.enter="handleSearch"
							@keydown.esc="searchModalOpen = false"
						/>
						<button
							v-if="searchQuery"
							class="md-icon-btn"
							type="button"
							aria-label="清空"
							@click="searchQuery = ''"
						>
							<span class="md-icon sm" aria-hidden="true">close</span>
						</button>
						<button
							class="md-icon-btn"
							type="button"
							aria-label="关闭搜索"
							@click="searchModalOpen = false"
						>
							<span class="md-icon" aria-hidden="true">close</span>
						</button>
					</div>
					<div class="search-hint md-body-small">
						按 Enter 跳转到文章归档搜索结果，按 Esc 关闭
					</div>
				</div>
			</div>
		</transition>
	</div>
</template>

<script>
import { useMaterialTheme } from '@/utils/theme';

export default {
	name: 'AppNav',
	setup() {
		const {
			palettes,
			currentPalette,
			currentMode,
			setPalette,
			toggleMode,
			isEffectiveDark,
		} = useMaterialTheme();

		return {
			palettes,
			currentPalette,
			currentMode,
			setPalette,
			toggleMode,
			isEffectiveDark,
		};
	},
	data() {
		return {
			isScrolled: false,
			mobileMenuOpen: false,
			searchModalOpen: false,
			paletteMenuOpen: false,
			searchQuery: '',
			systemDark: typeof window !== 'undefined' &&
				window.matchMedia &&
				window.matchMedia('(prefers-color-scheme: dark)').matches,
			mediaQuery: null,
			navItems: [
				{ path: '/', name: '首页', icon: 'home' },
				{ path: '/archive', name: '文章', icon: 'article' },
				{ path: '/projects', name: '项目', icon: 'code' },
				{ path: '/gallery', name: '画廊', icon: 'photo_library' },
				{ path: '/about', name: '关于', icon: 'person' },
				{ path: '/announcement', name: '声明', icon: 'campaign' },
			],
		};
	},
	computed: {
		darkModeActive() {
			if (this.currentMode === 'dark') return true;
			if (this.currentMode === 'light') return false;
			return this.systemDark;
		},
	},
	mounted() {
		window.addEventListener('scroll', this.handleScroll, { passive: true });
		document.addEventListener('click', this.closePaletteMenu);
		if (window.matchMedia) {
			this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			if (this.mediaQuery.addEventListener) {
				this.mediaQuery.addEventListener('change', this.onSystemThemeChange);
			}
		}
	},
	beforeUnmount() {
		window.removeEventListener('scroll', this.handleScroll);
		document.removeEventListener('click', this.closePaletteMenu);
		if (this.mediaQuery && this.mediaQuery.removeEventListener) {
			this.mediaQuery.removeEventListener('change', this.onSystemThemeChange);
		}
	},
	methods: {
		onSystemThemeChange(e) {
			this.systemDark = e.matches;
		},
		closePaletteMenu() {
			this.paletteMenuOpen = false;
		},
		selectPalette(id) {
			this.setPalette(id);
			this.paletteMenuOpen = false;
		},
		handleToggleMode() {
			this.toggleMode();
		},
		handleScroll() {
			this.isScrolled = window.scrollY > 12;
		},
		isRouteActive(path) {
			if (path === '/') {
				return this.$route.path === '/';
			}
			return this.$route.path.startsWith(path);
		},
		openSearchModal() {
			this.paletteMenuOpen = false;
			this.searchModalOpen = true;
			this.$nextTick(() => {
				if (this.$refs.modalSearchInput) {
					this.$refs.modalSearchInput.focus();
				}
			});
		},
		handleSearch() {
			if (this.searchQuery.trim()) {
				this.$router.push({
					path: '/archive',
					query: { q: this.searchQuery.trim() },
				});
				this.mobileMenuOpen = false;
				this.searchModalOpen = false;
			}
		},
	},
};
</script>

<style scoped>
/* Desktop Navigation Rail (Seamless Tonal Surface) */
.md-nav-rail {
	position: fixed;
	top: 0;
	left: 0;
	width: var(--md-rail-width, 88px);
	height: 100vh;
	background-color: var(--md-sys-color-surface-container);
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 16px 0 20px;
	gap: 16px;
	z-index: 1000;
	overflow-y: auto;
}

.rail-top {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 14px;
}

.rail-avatar-link {
	display: block;
	width: 44px;
	height: 44px;
	border-radius: var(--md-shape-full);
	overflow: hidden;
	transition: transform var(--md-duration-short) var(--md-easing-emphasized);
}

.rail-avatar-link:hover {
	transform: scale(1.06);
}

.rail-avatar {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}

.rail-destinations {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8px;
	width: 100%;
	flex: 1;
}

.rail-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	width: 100%;
	color: var(--md-sys-color-on-surface-variant);
	text-decoration: none;
	padding: 2px 0;
}

.rail-indicator {
	width: 56px;
	height: 32px;
	border-radius: var(--md-shape-full);
	display: flex;
	align-items: center;
	justify-content: center;
	color: inherit;
	transition: background-color var(--md-duration-short) var(--md-easing-emphasized),
		color var(--md-duration-short) var(--md-easing-emphasized),
		transform var(--md-duration-short) var(--md-easing-emphasized);
}

.rail-item.active .rail-indicator {
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
}

.rail-item.active .rail-label {
	color: var(--md-sys-color-on-surface);
	font-weight: 600;
}

.rail-label {
	color: var(--md-sys-color-on-surface-variant);
}

.rail-bottom {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6px;
	margin-top: auto;
	padding-top: 8px;
}

/* Material You Palette Popover */
.md-palette-popover {
	position: fixed;
	bottom: 24px;
	left: calc(var(--md-rail-width, 88px) + 12px);
	background-color: var(--md-sys-color-surface-container-high);
	color: var(--md-sys-color-on-surface);
	border-radius: var(--md-shape-lg, 16px);
	box-shadow: var(--md-elevation-3);
	padding: 16px;
	z-index: 2050;
	min-width: 220px;
}

.palette-menu-title {
	color: var(--md-sys-color-on-surface);
	margin-bottom: 12px;
}

.palette-swatch-list {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.palette-chip {
	width: 100%;
	justify-content: flex-start;
}

.swatch-dot {
	width: 14px;
	height: 14px;
	border-radius: 50%;
	flex-shrink: 0;
}

/* Mobile Top App Bar (< 960px) */
.md-top-app-bar {
	display: none;
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: var(--md-topbar-height, 64px);
	padding: 0 12px;
	background-color: var(--md-sys-color-surface);
	color: var(--md-sys-color-on-surface);
	align-items: center;
	justify-content: space-between;
	z-index: 1000;
	transition: background-color var(--md-duration-short) var(--md-easing-standard),
		box-shadow var(--md-duration-short) var(--md-easing-standard);
}

.md-top-app-bar.scrolled {
	background-color: var(--md-sys-color-surface-container);
	box-shadow: var(--md-elevation-2);
}

.topbar-leading {
	display: flex;
	align-items: center;
	gap: 8px;
}

.topbar-title {
	color: var(--md-sys-color-on-surface);
	font-weight: 500;
}

.topbar-actions {
	display: flex;
	align-items: center;
	gap: 2px;
}

/* Modal Navigation Drawer */
.md-drawer-scrim {
	position: fixed;
	inset: 0;
	background-color: rgba(0, 0, 0, 0.45);
	z-index: 2000;
	display: flex;
	justify-content: flex-start;
}

.md-nav-drawer {
	width: 82vw;
	max-width: 360px;
	height: 100%;
	background-color: var(--md-sys-color-surface-container-low);
	color: var(--md-sys-color-on-surface);
	border-radius: 0 var(--md-shape-lg) var(--md-shape-lg) 0;
	box-shadow: var(--md-elevation-3);
	padding: 16px 12px 24px;
	display: flex;
	flex-direction: column;
	gap: 12px;
	overflow-y: auto;
}

.drawer-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 4px 8px 8px;
}

.drawer-brand {
	display: flex;
	align-items: center;
	gap: 12px;
}

.drawer-avatar {
	width: 40px;
	height: 40px;
	border-radius: var(--md-shape-full);
	object-fit: cover;
}

.drawer-name {
	color: var(--md-sys-color-on-surface);
}

.drawer-search-wrap {
	padding: 0 4px;
}

.drawer-search-bar {
	height: 46px;
}

.drawer-list {
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.drawer-item {
	display: flex;
	align-items: center;
	gap: 12px;
	height: 56px;
	padding: 0 24px 0 16px;
	border-radius: var(--md-shape-full);
	color: var(--md-sys-color-on-surface-variant);
	text-decoration: none;
	transition: background-color var(--md-duration-short) var(--md-easing-standard),
		color var(--md-duration-short) var(--md-easing-standard);
}

.drawer-item.active {
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
}

/* Search Modal Overlay */
.md-search-scrim {
	position: fixed;
	inset: 0;
	background-color: rgba(0, 0, 0, 0.45);
	backdrop-filter: blur(4px);
	z-index: 2100;
	display: flex;
	align-items: flex-start;
	justify-content: center;
	padding: 80px 16px 16px;
}

.md-search-dialog {
	width: 100%;
	max-width: 600px;
	background-color: var(--md-sys-color-surface-container-high);
	border-radius: var(--md-shape-xl);
	box-shadow: var(--md-elevation-4);
	padding: 12px;
}

.modal-search-bar {
	background-color: var(--md-sys-color-surface-container-highest);
}

.search-hint {
	padding: 8px 16px 4px;
	color: var(--md-sys-color-on-surface-variant);
}

.md-scrim-enter-active,
.md-scrim-leave-active {
	transition: opacity var(--md-duration-short) var(--md-easing-standard);
}

.md-scrim-enter-from,
.md-scrim-leave-to {
	opacity: 0;
}

@media screen and (max-width: 959px) {
	.md-nav-rail {
		display: none;
	}
	.md-top-app-bar {
		display: flex;
	}
	.md-palette-popover {
		top: calc(var(--md-topbar-height, 64px) + 8px);
		bottom: auto;
		left: auto;
		right: 16px;
	}
}
</style>
