<template>
	<div class="md-home">
		<div class="home-container">
			<!-- 0. MATERIAL 3 EXPRESSIVE HERO BANNER -->
			<section class="home-section">
				<div class="welcome-banner md-card-primary">
					<svg class="welcome-motif" viewBox="0 0 400 300" aria-hidden="true">
						<circle cx="310" cy="60" r="110" fill="currentColor" opacity="0.08" />
						<circle cx="350" cy="210" r="90" fill="currentColor" opacity="0.06" />
						<circle cx="220" cy="240" r="56" fill="currentColor" opacity="0.05" />
					</svg>
					<div class="welcome-content">
						<h1 class="md-display-small welcome-title">Glowingstone</h1>
						<p class="md-body-large welcome-bio">
							JVM 虚拟机、系统级程序设计与开源探索。
						</p>
						<div class="welcome-actions">
							<router-link to="/archive" class="md-btn md-btn--filled">
								<span class="md-icon sm" aria-hidden="true">article</span>
								<span>阅读文章</span>
							</router-link>
							<router-link to="/projects" class="md-btn md-btn--tonal">
								<span class="md-icon sm" aria-hidden="true">code</span>
								<span>开源项目</span>
							</router-link>
						</div>
					</div>
				</div>
			</section>

			<!-- 1. HERO ARTICLE: 最新文章 -->
			<section v-if="heroArticle" class="home-section">
				<div class="section-header">
					<h2 class="md-headline-medium section-heading">最新文章</h2>
				</div>

				<article
					class="hero-card md-card-interactive md-state-layer"
					@click="goToArticle(heroArticle.id)"
				>
					<div class="hero-media">
						<img
							v-if="heroArticle.imagePath && heroArticle.imagePath !== 'none'"
							:src="heroArticle.imagePath"
							:alt="heroArticle.title"
							class="hero-img"
						/>
						<div v-else class="hero-img-fallback">
							<span class="md-assist-chip">{{ heroArticle.category }}</span>
						</div>
					</div>

					<div class="hero-content">
						<div class="hero-meta-row">
							<span class="md-assist-chip primary">{{ getBadgeName(heroArticle.category) }}</span>
							<span class="md-label-medium hero-date">{{ heroArticle.date }}</span>
						</div>
						<h3 class="hero-title md-headline-small">{{ heroArticle.title }}</h3>
						<p class="hero-excerpt md-body-large">{{ heroArticle.abstract }}</p>
						<div class="hero-footer">
							<span class="md-label-large hero-cta">
								阅读全文
								<span class="md-icon sm" aria-hidden="true">arrow_forward</span>
							</span>
						</div>
					</div>
				</article>
			</section>

			<!-- 2. 3-COLUMN FEATURED ARTICLES -->
			<section v-if="gridArticles.length > 0" class="home-section">
				<div class="feature-grid">
					<article
						v-for="article in gridArticles"
						:key="article.id"
						class="feature-card md-card-tonal interactive md-card-interactive md-state-layer"
						@click="goToArticle(article.id)"
					>
						<div class="feature-media">
							<img
								v-if="article.imagePath && article.imagePath !== 'none'"
								:src="article.imagePath"
								:alt="article.title"
								class="feature-img"
								loading="lazy"
							/>
							<div v-else class="feature-media-fallback">
								<span class="md-label-large">{{ getBadgeName(article.category) }}</span>
							</div>
						</div>

						<div class="feature-body">
							<div class="feature-meta">
								<span class="md-assist-chip">{{ getBadgeName(article.category) }}</span>
								<span class="md-label-small feature-date">{{ article.date }}</span>
							</div>
							<h3 class="feature-title md-title-large">{{ article.title }}</h3>
							<p class="feature-abstract md-body-medium">{{ article.abstract }}</p>
						</div>
					</article>
				</div>

				<div class="view-all-row">
					<router-link to="/archive" class="md-btn md-btn--tonal">
						<span>查看全部</span>
						<span class="md-icon sm" aria-hidden="true">arrow_forward</span>
					</router-link>
				</div>
			</section>

			<!-- 3. MORE ARTICLES (M3 Two-Line List) -->
			<section v-if="moreArticles.length > 0" class="home-section">
				<div class="section-header">
					<h2 class="md-headline-medium section-heading">更多文章</h2>
				</div>

				<div class="md-list-card">
					<template v-for="(article, idx) in moreArticles" :key="article.id">
						<div
							class="md-list-item md-state-layer"
							@click="goToArticle(article.id)"
						>
							<div class="list-thumb">
								<img
									v-if="article.imagePath && article.imagePath !== 'none'"
									:src="article.imagePath"
									:alt="article.title"
									class="list-thumb-img"
									loading="lazy"
								/>
								<div v-else class="list-thumb-fallback">
									<span class="md-icon sm" aria-hidden="true">article</span>
								</div>
							</div>

							<div class="list-text">
								<div class="list-headline md-title-medium">{{ article.title }}</div>
								<div class="list-supporting md-body-medium">
									<span>{{ getBadgeName(article.category) }}</span>
									<span class="meta-dot">·</span>
									<span>{{ article.date }}</span>
									<span class="meta-dot">·</span>
									<span class="supporting-abstract">{{ article.abstract }}</span>
								</div>
							</div>

							<span class="md-icon list-trailing" aria-hidden="true">chevron_right</span>
						</div>
						<div v-if="idx < moreArticles.length - 1" class="inset-divider-wrap">
							<hr class="md-divider" />
						</div>
					</template>
				</div>
			</section>

			<!-- 4. OPEN SOURCE PROJECTS -->
			<section class="home-section">
				<div class="section-header with-action">
					<h2 class="md-headline-medium section-heading">开源项目</h2>
					<router-link to="/projects" class="md-btn md-btn--text">
						查看全部 ({{ projectList.length }}) &rarr;
					</router-link>
				</div>

				<div class="home-projects-grid">
					<ProjectCard
						v-for="proj in featuredProjectList"
						:key="proj.owner + '/' + proj.repo"
						:project="proj"
					/>
				</div>
			</section>

			<!-- 5. TECH SPECS & PROFILE -->
			<section class="home-section">
				<SpecsSection :msg="msg" />
			</section>

			<!-- 6. JOURNALS / QUICK READS -->
			<section class="home-section">
				<Journals />
			</section>

			<VisitCounter />
		</div>
	</div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import path from 'path';
import fm from 'front-matter';
import SpecsSection from './Title.vue';
import Journals from './Journals.vue';
import VisitCounter from './VisitCounter.vue';
import ProjectCard from './ProjectCard.vue';
import { projects as initialProjects, withLiveStats } from '@/data/projects';

export default {
	name: 'HomePage',
	components: {
		SpecsSection,
		Journals,
		VisitCounter,
		ProjectCard,
	},
	data() {
		return {
			msg: "I got electric light, and I got second sight.\n" +
				"Got amazing powers of observation.\n" +
				"And that is how I know,\n" +
				"When I try to get through on the telephone to you,\n" +
				"There'll be nobody home.\n" +
				"— Pink Floyd 《The Wall》",
		};
	},
	setup() {
		const router = useRouter();
		const heroArticle = ref(null);
		const gridArticles = ref([]);
		const moreArticles = ref([]);
		const projectList = ref([...initialProjects]);
		const featuredProjectList = computed(() => projectList.value.filter((p) => p.featured));

		const goToArticle = (articleId) => {
			router.push(`/article/${articleId}`);
		};

		const getBadgeName = (cat, fallback = '技术') => {
			return cat || fallback;
		};

		onMounted(async () => {
			try {
				const files = require.context("@root/public/articles/", true, /\.md$/);
				const filelist = files.keys();
				const loaded = [];

				for (const key of filelist) {
					const data = fm(files(key));
					const fileName = path.basename(key);

					let imagePath = '/default.jpg';
					const picture = data.attributes.picture;
					let category = '技术';

					switch (data.attributes.category) {
						case 0: category = '技术'; break;
						case 1: category = '闲聊'; break;
						case 2: category = '时事'; break;
						case 3: category = '文章/小说'; break;
						default: category = '技术';
					}

					if (picture && picture !== "none") {
						imagePath = picture;
					}

					loaded.push({
						id: fileName,
						title: data.attributes.title || fileName,
						abstract: data.attributes.abstract || '探索深度思考与系统设计架构。',
						imagePath: imagePath,
						category: category,
						ai_generated: data.attributes.ai_generated,
						date: data.attributes.date || 'October 20, 2026',
					});
				}

				const withImages = loaded.filter(a => a.imagePath && a.imagePath !== '/default.jpg');
				const others = loaded.filter(a => !withImages.includes(a));
				const ordered = [...withImages, ...others];

				if (ordered.length > 0) {
					heroArticle.value = ordered[0];
				}
				if (ordered.length > 1) {
					gridArticles.value = ordered.slice(1, 4);
				}
				if (ordered.length > 4) {
					moreArticles.value = ordered.slice(4, 10);
				}
			} catch (err) {
				console.error("Failed to load articles:", err);
			}

			projectList.value = await withLiveStats(initialProjects);
		});

		return {
			heroArticle,
			gridArticles,
			moreArticles,
			projectList,
			featuredProjectList,
			goToArticle,
			getBadgeName,
		};
	},
};
</script>

<style scoped>
.md-home {
	width: 100%;
	padding: 8px 0 32px;
}

.home-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.home-section {
	margin-bottom: 48px;
}

/* 0. Welcome Expressive Banner */
.welcome-banner {
	position: relative;
	padding: 40px 36px;
	border-radius: var(--md-shape-xl, 28px);
	overflow: hidden;
}

.welcome-motif {
	position: absolute;
	right: -20px;
	top: -20px;
	width: 340px;
	height: 260px;
	color: var(--md-sys-color-primary);
	pointer-events: none;
}

.welcome-content {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	gap: 12px;
	max-width: 620px;
}

.welcome-title {
	color: var(--md-sys-color-on-primary-container);
}

.welcome-bio {
	color: var(--md-sys-color-on-primary-container);
	opacity: 0.88;
}

.welcome-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin-top: 8px;
}

.section-header {
	margin-bottom: 18px;
}

.section-header.with-action {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	flex-wrap: wrap;
}

.section-heading {
	color: var(--md-sys-color-on-surface);
}

/* 1. Hero Article Card */
.hero-card {
	position: relative;
	display: grid;
	grid-template-columns: 1.2fr 1fr;
	border-radius: var(--md-shape-xl, 28px);
	overflow: hidden;
	cursor: pointer;
	background-color: var(--md-sys-color-surface-container-high);
	transition: background-color var(--md-duration-short) var(--md-easing-standard),
		box-shadow var(--md-duration-medium) var(--md-easing-emphasized),
		transform var(--md-duration-medium) var(--md-easing-emphasized);
}

.hero-card:hover {
	box-shadow: var(--md-elevation-2);
	transform: translateY(-2px);
}

.hero-media {
	width: 100%;
	min-height: 320px;
	max-height: 420px;
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container-highest);
}

.hero-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	transition: transform var(--md-duration-medium) var(--md-easing-emphasized);
}

.hero-card:hover .hero-img {
	transform: scale(1.03);
}

.hero-img-fallback {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: var(--md-sys-color-secondary-container);
}

.hero-content {
	padding: 36px;
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 14px;
}

.hero-meta-row {
	display: flex;
	align-items: center;
	gap: 12px;
	flex-wrap: wrap;
}

.hero-date {
	color: var(--md-sys-color-on-surface-variant);
}

.hero-title {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

.hero-excerpt {
	color: var(--md-sys-color-on-surface-variant);
	margin: 0;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.hero-footer {
	margin-top: 4px;
}

.hero-cta {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	color: var(--md-sys-color-primary);
}

/* 2. 3-Column Feature Cards */
.feature-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
	margin-bottom: 24px;
}

.feature-card {
	display: flex;
	flex-direction: column;
	overflow: hidden;
	cursor: pointer;
	border-radius: var(--md-shape-card, 24px);
}

.feature-media {
	width: 100%;
	aspect-ratio: 16 / 9;
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container-highest);
}

.feature-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	transition: transform var(--md-duration-medium) var(--md-easing-emphasized);
}

.feature-card:hover .feature-img {
	transform: scale(1.04);
}

.feature-media-fallback {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
}

.feature-body {
	padding: 20px;
	display: flex;
	flex-direction: column;
	gap: 10px;
	flex: 1;
}

.feature-meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}

.feature-date {
	color: var(--md-sys-color-on-surface-variant);
}

.feature-title {
	color: var(--md-sys-color-on-surface);
	margin: 0;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.feature-abstract {
	color: var(--md-sys-color-on-surface-variant);
	margin: 0;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.view-all-row {
	display: flex;
	justify-content: center;
}

/* 3. More Articles M3 Two-Line List */
.md-list-card {
	border-radius: var(--md-shape-card, 24px);
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container);
}

.md-list-item {
	display: flex;
	align-items: center;
	gap: 16px;
	padding: 14px 20px;
	cursor: pointer;
}

.inset-divider-wrap {
	padding: 0 20px;
}

.list-thumb {
	width: 56px;
	height: 56px;
	border-radius: var(--md-shape-lg, 16px);
	overflow: hidden;
	flex-shrink: 0;
	background-color: var(--md-sys-color-surface-container-highest);
}

.list-thumb-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}

.list-thumb-fallback {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	color: var(--md-sys-color-on-surface-variant);
}

.list-text {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: 2px;
}

.list-headline {
	color: var(--md-sys-color-on-surface);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.list-supporting {
	color: var(--md-sys-color-on-surface-variant);
	display: flex;
	align-items: center;
	gap: 6px;
	white-space: nowrap;
	overflow: hidden;
}

.supporting-abstract {
	overflow: hidden;
	text-overflow: ellipsis;
}

.meta-dot {
	opacity: 0.6;
}

.list-trailing {
	color: var(--md-sys-color-on-surface-variant);
}

/* 4. Open Source Projects Grid */
.home-projects-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
	gap: 20px;
}

@media screen and (max-width: 960px) {
	.welcome-banner {
		padding: 28px 24px;
	}
	.hero-card {
		grid-template-columns: 1fr;
	}
	.hero-media {
		min-height: 220px;
	}
	.hero-content {
		padding: 24px;
	}
	.feature-grid {
		grid-template-columns: 1fr;
	}
}

@media screen and (max-width: 480px) {
	.home-projects-grid {
		grid-template-columns: 1fr;
	}
}
</style>
