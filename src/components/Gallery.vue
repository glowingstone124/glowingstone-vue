<template>
	<div class="md-gallery-page">
		<!-- M3 Basic Dialog: Bandwidth Warning -->
		<transition name="md-fade">
			<div v-if="showWarn" class="warn-overlay">
				<div class="md-dialog-card" role="dialog" aria-modal="true" aria-labelledby="gallery-warn-title">
					<div class="dialog-icon-box">
						<span class="md-icon dialog-icon" aria-hidden="true">photo_library</span>
					</div>
					<h3 id="gallery-warn-title" class="md-headline-small dialog-title">该页面含有大量图片</h3>
					<p class="md-body-medium dialog-desc">
						预估需要消耗 &gt;30MB 流量，请确认是否继续加载？
					</p>
					<div class="dialog-actions">
						<button type="button" class="md-btn md-btn--text" @click="abortToHome">返回首页</button>
						<button type="button" class="md-btn md-btn--filled" @click="goLoadImages">继续浏览</button>
					</div>
				</div>
			</div>
		</transition>

		<!-- Main Gallery Container -->
		<div v-if="!showWarn" class="gallery-main-container">
			<header class="page-header">
				<h1 class="md-display-small page-title">画廊</h1>
				<span class="md-assist-chip secondary">
					<span class="md-icon sm" aria-hidden="true">photo_library</span>
					{{ galleryItems.length }} 张照片
				</span>
			</header>

			<div class="md-photo-grid">
				<article
					v-for="(item, idx) in galleryItems"
					:key="idx"
					class="md-photo-card md-card-tonal interactive md-card-interactive md-state-layer"
					:class="idx === 0 || idx === 4 ? 'span-2' : ''"
					@click="openLightbox(idx)"
				>
					<div class="photo-media-box">
						<div v-if="thumbLoading[idx]" class="photo-shimmer" aria-hidden="true"></div>
						<img
							:src="item.thumbnailUrl || item.imageUrl"
							:alt="item.description"
							class="photo-img"
							:class="{ loaded: !thumbLoading[idx] }"
							loading="lazy"
							@load="onThumbLoaded(idx)"
							@error="onThumbLoaded(idx)"
						/>
					</div>

					<div class="photo-caption-bar">
						<span class="md-assist-chip photo-date-chip">{{ item.date }}</span>
						<p class="photo-caption md-body-large">{{ item.description }}</p>
					</div>
				</article>
			</div>
		</div>

		<!-- M3 Lightbox Viewer -->
		<transition name="md-fade">
			<div v-if="lightboxIndex !== null" class="lightbox-backdrop" @click.self="closeLightbox">
				<div class="lightbox-shell" role="dialog" aria-modal="true" aria-label="图片预览">
					<div class="lightbox-topbar">
						<span class="md-assist-chip secondary lb-index-chip">
							{{ lightboxIndex + 1 }} / {{ galleryItems.length }}
						</span>
						<div class="lightbox-top-actions">
							<a
								:href="galleryItems[lightboxIndex].imageUrl"
								target="_blank"
								rel="noopener"
								class="md-icon-btn lb-top-btn"
								title="在新标签页打开原图"
								aria-label="在新标签页打开原图"
							>
								<span class="md-icon" aria-hidden="true">open_in_new</span>
							</a>
							<button
								type="button"
								class="md-icon-btn lb-top-btn"
								aria-label="关闭预览"
								@click="closeLightbox"
							>
								<span class="md-icon" aria-hidden="true">close</span>
							</button>
						</div>
					</div>

					<div class="lightbox-stage">
						<button
							type="button"
							class="md-icon-btn tonal lb-nav-btn prev"
							aria-label="上一张"
							@click.stop="prevPhoto"
						>
							<span class="md-icon" aria-hidden="true">chevron_left</span>
						</button>

						<div class="lightbox-image-wrap">
							<div v-if="lightboxLoading" class="lb-spinner" aria-label="加载原图中">
								<span class="md-icon lb-spin-icon" aria-hidden="true">progress_activity</span>
							</div>
							<img
								:key="galleryItems[lightboxIndex].imageUrl"
								:src="galleryItems[lightboxIndex].imageUrl"
								:alt="galleryItems[lightboxIndex].description"
								class="lightbox-img"
								@load="lightboxLoading = false"
								@error="lightboxLoading = false"
							/>
						</div>

						<button
							type="button"
							class="md-icon-btn tonal lb-nav-btn next"
							aria-label="下一张"
							@click.stop="nextPhoto"
						>
							<span class="md-icon" aria-hidden="true">chevron_right</span>
						</button>
					</div>

					<div class="lightbox-caption-bar">
						<span class="md-assist-chip">{{ galleryItems[lightboxIndex].date }}</span>
						<p class="md-body-large lb-desc">{{ galleryItems[lightboxIndex].description }}</p>
					</div>
				</div>
			</div>
		</transition>

		<VisitCounter />
	</div>
</template>

<script>
import VisitCounter from "@/components/VisitCounter.vue";

export default {
	name: 'GalleryPage',
	components: { VisitCounter },
	data() {
		return {
			showWarn: true,
			lightboxIndex: null,
			lightboxLoading: false,
			thumbLoading: [],
			galleryItems: [
				{
					imageUrl: 'https://bucket.glowingstone.cn/instant_blue.jpg',
					description: 'Instant Blue背景图，因为这首歌喜欢上了秘封',
					date: '第138季 日与秋与木之年',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/synchro0.jpg',
					description: '圆梦Synchro0，感谢朋友投喂',
					date: '第140季 星与春与土之年 & 2025/1/11',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/koishi_with_xnu.jpeg',
					description: '恋恋和XNU，摄于SUES长宁校区',
					date: '第139季 月与冬与金之年 & 2024/10/29',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/hifuu_city2.jpg',
					description: '秘封...',
					date: '2024/10',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/kotlin_shanghai_0703.jpg',
					description: 'Kotlin上海用户组在24年7月的聚会，我与上海KUG的朋友们',
					date: '2024/07',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/shanghai_srbs1.jpg',
					description: '森罗万象10/5上海 one man live，有幸到场',
					date: '2024/10',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/shanghai_srbs2.png',
					description: '森罗万象10/5上海 one man live，合照',
					date: '2024/10',
				},
				{
					imageUrl: 'https://bucket.glowingstone.cn/kotlin_shanghai_0301.jpg',
					description: 'KUG Shanghai X Jetbrains，3/1线下活动的合影',
					date: '2024/03',
				},
			],
		};
	},
	created() {
		this.thumbLoading = this.galleryItems.map(() => true);
	},
	mounted() {
		window.addEventListener('keydown', this.handleKeydown);
	},
	beforeUnmount() {
		window.removeEventListener('keydown', this.handleKeydown);
	},
	methods: {
		goLoadImages() {
			this.showWarn = false;
		},
		abortToHome() {
			this.$router.push('/');
		},
		onThumbLoaded(idx) {
			this.thumbLoading[idx] = false;
		},
		openLightbox(index) {
			this.lightboxLoading = true;
			this.lightboxIndex = index;
		},
		closeLightbox() {
			this.lightboxIndex = null;
			this.lightboxLoading = false;
		},
		prevPhoto() {
			if (this.lightboxIndex === null) return;
			this.lightboxLoading = true;
			this.lightboxIndex = (this.lightboxIndex - 1 + this.galleryItems.length) % this.galleryItems.length;
		},
		nextPhoto() {
			if (this.lightboxIndex === null) return;
			this.lightboxLoading = true;
			this.lightboxIndex = (this.lightboxIndex + 1) % this.galleryItems.length;
		},
		handleKeydown(e) {
			if (this.lightboxIndex === null) return;
			if (e.key === 'Escape') {
				this.closeLightbox();
			} else if (e.key === 'ArrowLeft') {
				this.prevPhoto();
			} else if (e.key === 'ArrowRight') {
				this.nextPhoto();
			}
		},
	},
};
</script>

<style scoped>
.md-gallery-page {
	width: 100%;
	padding: 16px 0 40px;
}

.gallery-main-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.page-header {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-bottom: 28px;
	flex-wrap: wrap;
}

.page-title {
	color: var(--md-sys-color-on-surface);
}

.md-photo-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
}

.md-photo-card {
	display: flex;
	flex-direction: column;
	border-radius: var(--md-shape-card, 24px);
	overflow: hidden;
	cursor: pointer;
}

.md-photo-card.span-2 {
	grid-column: span 2;
}

.photo-media-box {
	position: relative;
	width: 100%;
	height: 280px;
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container-highest);
}

.md-photo-card.span-2 .photo-media-box {
	height: 320px;
}

.photo-shimmer {
	position: absolute;
	inset: 0;
	background: linear-gradient(
		90deg,
		var(--md-sys-color-surface-container-high) 0%,
		var(--md-sys-color-surface-container-highest) 50%,
		var(--md-sys-color-surface-container-high) 100%
	);
	background-size: 200% 100%;
	animation: md-shimmer 1.4s infinite linear;
}

@keyframes md-shimmer {
	0% { background-position: 200% 0; }
	100% { background-position: -200% 0; }
}

.photo-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	opacity: 0;
	transition: opacity 280ms var(--md-easing-standard),
		transform var(--md-duration-medium) var(--md-easing-emphasized);
}

.photo-img.loaded {
	opacity: 1;
}

.md-photo-card:hover .photo-img {
	transform: scale(1.03);
}

.photo-caption-bar {
	padding: 16px 20px 20px;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 8px;
}

.photo-date-chip {
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
}

.photo-caption {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

/* M3 Dialog */
.warn-overlay {
	position: fixed;
	inset: 0;
	background-color: rgba(0, 0, 0, 0.48);
	backdrop-filter: blur(8px);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2000;
	padding: 24px;
}

.md-dialog-card {
	background-color: var(--md-sys-color-surface-container-high);
	color: var(--md-sys-color-on-surface);
	border-radius: var(--md-shape-xl, 28px);
	padding: 28px;
	max-width: 420px;
	width: 100%;
	text-align: center;
	box-shadow: var(--md-elevation-4);
}

.dialog-icon-box {
	margin-bottom: 12px;
}

.dialog-icon {
	font-size: 32px;
	color: var(--md-sys-color-secondary);
}

.dialog-title {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 12px;
}

.dialog-desc {
	color: var(--md-sys-color-on-surface-variant);
	margin: 0 0 24px;
}

.dialog-actions {
	display: flex;
	justify-content: flex-end;
	gap: 8px;
}

/* Lightbox Modal */
.lightbox-backdrop {
	position: fixed;
	inset: 0;
	background-color: rgba(10, 10, 14, 0.9);
	backdrop-filter: blur(12px);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 3000;
	padding: 20px;
}

.lightbox-shell {
	width: 100%;
	max-width: 1080px;
	max-height: 92vh;
	display: flex;
	flex-direction: column;
	gap: 16px;
}

.lightbox-topbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.lightbox-top-actions {
	display: flex;
	align-items: center;
	gap: 8px;
}

.lb-top-btn {
	color: #ffffff;
	background-color: rgba(255, 255, 255, 0.14);
}

.lightbox-stage {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 12px;
	min-height: 240px;
}

.lightbox-image-wrap {
	position: relative;
	flex: 1;
	min-width: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	max-height: 70vh;
}

.lb-spinner {
	position: absolute;
	color: #ffffff;
}

.lb-spin-icon {
	font-size: 36px;
	animation: md-spin 0.9s linear infinite;
}

@keyframes md-spin {
	to { transform: rotate(360deg); }
}

.lightbox-img {
	max-width: 100%;
	max-height: 70vh;
	object-fit: contain;
	border-radius: var(--md-shape-lg, 16px);
	display: block;
}

.lb-nav-btn {
	flex-shrink: 0;
}

.lightbox-caption-bar {
	background-color: var(--md-sys-color-surface-container-high);
	color: var(--md-sys-color-on-surface);
	border-radius: var(--md-shape-xl, 28px);
	padding: 14px 20px;
	display: flex;
	align-items: center;
	gap: 14px;
	flex-wrap: wrap;
}

.lb-desc {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

.md-fade-enter-active,
.md-fade-leave-active {
	transition: opacity var(--md-duration-short) var(--md-easing-standard);
}

.md-fade-enter-from,
.md-fade-leave-to {
	opacity: 0;
}

@media screen and (max-width: 1024px) {
	.md-photo-grid {
		grid-template-columns: repeat(2, 1fr);
	}
	.md-photo-card.span-2 {
		grid-column: span 1;
	}
	.md-photo-card.span-2 .photo-media-box {
		height: 280px;
	}
}

@media screen and (max-width: 640px) {
	.md-photo-grid {
		grid-template-columns: 1fr;
	}
	.lb-nav-btn {
		width: 36px;
		height: 36px;
	}
}
</style>
