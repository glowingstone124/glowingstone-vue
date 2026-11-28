<template>
	<div class="md-about-page">
		<div class="about-container">
			<header class="page-header">
				<h1 class="md-display-small page-title">关于萤石</h1>
			</header>

			<div class="about-bento-grid">
				<!-- 1. Operator Bio Card (Primary Container) -->
				<section class="bento-tile col-span-7 md-card-primary">
					<div>
						<div class="bio-avatar-row">
							<img src="https://avatars.githubusercontent.com/u/163746181" alt="Avatar" class="bio-avatar" />
							<div>
								<h2 class="bio-title md-headline-small">
									glowingstone <span class="sub-name md-title-medium">萤石</span>
								</h2>
								<p class="bio-subtitle md-body-medium">现居上海 · JVM &amp; 系统级架构设计</p>
							</div>
						</div>
						<p class="bio-paragraph md-body-large">
							主要专注于研究 JVM 虚拟机内部机制、Linux/POSIX 规范环境下的高并发网络服务与底层程序架构。业余时间在持续弹奏与研习吉他音乐。
						</p>
					</div>
					<div class="bio-badges">
						<span class="md-assist-chip">性能调优</span>
						<span class="md-assist-chip secondary">JVM 痴子</span>
						<span class="md-assist-chip tertiary">开源探索</span>
					</div>
				</section>

				<!-- 2. Infrastructure & Site Architecture Card -->
				<section class="bento-tile col-span-5 md-card-tonal">
					<div>
						<h2 class="md-title-large tile-heading">关于本站</h2>
						<div class="infra-list">
							<div class="infra-item md-body-small">
								<span class="i-key">前端框架</span>
								<span class="i-val">Vue 3.5 (Composition API)</span>
							</div>
							<div class="infra-item md-body-small">
								<span class="i-key">视觉风格</span>
								<span class="i-val">Material Design 3 (Material You)</span>
							</div>
							<div class="infra-item md-body-small">
								<span class="i-key">网络架构</span>
								<span class="i-val">Cloudflare Pages &amp; Workers</span>
							</div>
							<div class="infra-item md-body-small">
								<span class="i-key">数学排版</span>
								<span class="i-val">KaTeX + Marked Engine</span>
							</div>
						</div>
					</div>

					<div class="github-repo-card md-card-interactive md-state-layer" @click="redirectToGithub">
						<img
							src="https://socialify.git.ci/glowingstone124/glowingstone-vue/image?description=1&descriptionEditable=%E5%9C%A8github%E4%B8%8A%E6%89%BE%E5%88%B0%E6%88%91&font=Inter&language=1&name=1&owner=1&pattern=Plus&stargazers=1&theme=Light"
							alt="GitHub Banner"
							class="github-banner-img"
						/>
					</div>
				</section>

				<!-- 3. Music & Guitar Interests Card -->
				<section class="bento-tile col-span-7 md-card-tonal">
					<div>
						<h2 class="md-title-large tile-heading">音乐与吉他</h2>
						<p class="music-intro md-body-medium">
							前卫摇滚与布鲁斯忠实拥趸，热爱 70 至 80 年代经典欧美摇滚乐，最崇尚 Pink Floyd 与 Led Zeppelin。国内摇滚偏好万能青年旅店等厚重叙事乐队。日常使用 Fender Stratocaster Vintage 练习。
						</p>
					</div>
					<div class="music-cards-grid">
						<div class="music-mini-card">
							<span class="m-title md-title-small">Pink Floyd</span>
							<span class="m-sub md-body-small">《The Wall》, 《Animals》</span>
						</div>
						<div class="music-mini-card">
							<span class="m-title md-title-small">Led Zeppelin</span>
							<span class="m-sub md-body-small">Hard Rock &amp; Blues</span>
						</div>
						<div class="music-mini-card">
							<span class="m-title md-title-small">万能青年旅店</span>
							<span class="m-sub md-body-small">《冀西南林路行》</span>
						</div>
						<div class="music-mini-card">
							<span class="m-title md-title-small">Fender Stratocaster</span>
							<span class="m-sub md-body-small">Vintage Reissue</span>
						</div>
					</div>
				</section>

				<!-- 4. Social Uplink & Contact List Card -->
				<section class="bento-tile col-span-5 contact-tile">
					<h2 class="md-title-large tile-heading">联系方式</h2>
					<div class="contact-list-card">
						<a href="https://github.com/glowingstone124" target="_blank" rel="noopener" class="contact-list-item md-list-item md-state-layer">
							<span class="md-icon contact-leading" aria-hidden="true">code</span>
							<div class="contact-text">
								<span class="md-title-small contact-brand">GitHub</span>
								<span class="md-body-small contact-handle">@glowingstone124</span>
							</div>
							<span class="md-icon sm contact-trailing" aria-hidden="true">open_in_new</span>
						</a>
						<hr class="md-divider" />
						<a href="https://steamcommunity.com/profiles/76561199236874427/" target="_blank" rel="noopener" class="contact-list-item md-list-item md-state-layer">
							<span class="md-icon contact-leading" aria-hidden="true">sports_esports</span>
							<div class="contact-text">
								<span class="md-title-small contact-brand">Steam</span>
								<span class="md-body-small contact-handle">个人资料库</span>
							</div>
							<span class="md-icon sm contact-trailing" aria-hidden="true">open_in_new</span>
						</a>
						<hr class="md-divider" />
						<a href="https://x.com/QuantumOriginal" target="_blank" rel="noopener" class="contact-list-item md-list-item md-state-layer">
							<span class="md-icon contact-leading" aria-hidden="true">alternate_email</span>
							<div class="contact-text">
								<span class="md-title-small contact-brand">X / Twitter</span>
								<span class="md-body-small contact-handle">@QuantumOriginal</span>
							</div>
							<span class="md-icon sm contact-trailing" aria-hidden="true">open_in_new</span>
						</a>
						<hr class="md-divider" />
						<a href="mailto:hanseroffcial@outlook.com" class="contact-list-item md-list-item md-state-layer">
							<span class="md-icon contact-leading" aria-hidden="true">mail</span>
							<div class="contact-text">
								<span class="md-title-small contact-brand">Email</span>
								<span class="md-body-small contact-handle">hanseroffcial@outlook.com</span>
							</div>
							<span class="md-icon sm contact-trailing" aria-hidden="true">open_in_new</span>
						</a>
					</div>
				</section>

				<!-- 5. Open Source Projects Quick Link Tile -->
				<section class="bento-tile col-span-12 projects-banner-tile">
					<div class="projects-banner-left">
						<h2 class="md-title-large projects-banner-title">开源项目</h2>
						<p class="md-body-medium projects-banner-desc">
							查看我发起与参与的 lamp-vm、QAPI3、QPlugin-Survival2、KasugaLibNext 等开源项目。
						</p>
					</div>
					<router-link to="/projects" class="md-btn md-btn--filled">
						<span class="md-icon sm" aria-hidden="true">code</span>
						<span>浏览开源项目</span>
					</router-link>
				</section>
			</div>

			<VisitCounter />
		</div>
	</div>
</template>

<script>
import VisitCounter from "@/components/VisitCounter.vue";

export default {
	name: 'AboutPage',
	components: { VisitCounter },
	methods: {
		redirectToGithub() {
			window.open('https://github.com/glowingstone124', '_blank');
		},
	},
};
</script>

<style scoped>
.md-about-page {
	width: 100%;
	padding: 16px 0 40px;
}

.about-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.page-header {
	margin-bottom: 28px;
}

.page-title {
	color: var(--md-sys-color-on-surface);
}

.about-bento-grid {
	display: grid;
	grid-template-columns: repeat(12, 1fr);
	gap: 20px;
}

.col-span-12 { grid-column: span 12; }
.col-span-7 { grid-column: span 7; }
.col-span-5 { grid-column: span 5; }

.bento-tile {
	padding: 28px;
	border-radius: var(--md-shape-card, 24px);
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	gap: 20px;
}

.tile-heading {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 14px;
}

.bio-avatar-row {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-bottom: 16px;
}

.bio-avatar {
	width: 68px;
	height: 68px;
	border-radius: var(--md-shape-full);
	object-fit: cover;
}

.bio-title {
	color: var(--md-sys-color-on-primary-container);
}

.sub-name {
	opacity: 0.8;
	margin-left: 6px;
}

.bio-subtitle {
	color: var(--md-sys-color-on-primary-container);
	opacity: 0.85;
	margin-top: 2px;
}

.bio-paragraph {
	color: var(--md-sys-color-on-primary-container);
	margin: 0;
}

.bio-badges {
	display: flex;
	gap: 8px;
	flex-wrap: wrap;
}

.infra-list {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.infra-item {
	display: flex;
	justify-content: space-between;
	gap: 12px;
	padding-bottom: 8px;
	border-bottom: 1px solid var(--md-sys-color-outline-variant);
}

.i-key {
	color: var(--md-sys-color-on-surface-variant);
}

.i-val {
	color: var(--md-sys-color-on-surface);
	font-weight: 500;
	text-align: right;
}

.github-repo-card {
	border-radius: var(--md-shape-lg, 16px);
	overflow: hidden;
	cursor: pointer;
}

.github-banner-img {
	width: 100%;
	display: block;
}

.music-intro {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

.music-cards-grid {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 12px;
}

.music-mini-card {
	background-color: var(--md-sys-color-surface-container-high);
	padding: 14px 16px;
	border-radius: var(--md-shape-lg, 16px);
	display: flex;
	flex-direction: column;
	gap: 2px;
}

.m-title {
	color: var(--md-sys-color-on-surface);
}

.m-sub {
	color: var(--md-sys-color-on-surface-variant);
}

.contact-tile {
	background-color: var(--md-sys-color-surface-container-high);
	justify-content: flex-start;
}

.contact-list-card {
	border-radius: var(--md-shape-lg, 16px);
	background-color: var(--md-sys-color-surface-container-low);
	overflow: hidden;
}

.contact-list-item {
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 12px 16px;
	color: var(--md-sys-color-on-surface);
	text-decoration: none;
}

.contact-leading {
	color: var(--md-sys-color-primary);
}

.contact-text {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
}

.contact-brand {
	color: var(--md-sys-color-on-surface);
}

.contact-handle {
	color: var(--md-sys-color-on-surface-variant);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.contact-trailing {
	color: var(--md-sys-color-on-surface-variant);
}

.projects-banner-tile {
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
	border-radius: var(--md-shape-xl, 28px);
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
}

.projects-banner-left {
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.projects-banner-title {
	color: var(--md-sys-color-on-secondary-container);
}

.projects-banner-desc {
	color: var(--md-sys-color-on-secondary-container);
	opacity: 0.88;
}

@media screen and (max-width: 860px) {
	.col-span-7, .col-span-5 {
		grid-column: span 12;
	}
	.music-cards-grid {
		grid-template-columns: 1fr;
	}
}
</style>
