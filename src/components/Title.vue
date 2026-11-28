<template>
	<div class="md-specs-section">
		<header class="specs-header">
			<h2 class="md-headline-medium specs-heading">Designed by Glowingstone</h2>
		</header>

		<div class="specs-bento-grid">
			<!-- Signature Card (Hero Span) -->
			<div class="bento-card col-span-12 signature-card md-card-filled interactive md-card-interactive md-state-layer" @click="replaySignature">
				<div class="signature-wrapper">
					<img :key="signatureKey" src="@/assets/me.svg" class="signature-svg" alt="Glowingstone signature" />
				</div>
				<div class="signature-caption md-label-large">
					<span class="caption-brand">GLOWSTONE 萤石</span>
					<span class="caption-divider">·</span>
					<span class="caption-desc">JVM &amp; System Architecture Engineer</span>
				</div>
			</div>

			<!-- Quote Card -->
			<div class="bento-card col-span-7 md-card-tonal quote-card">
				<h3 class="md-title-medium card-heading">随想</h3>
				<blockquote class="md-quote md-body-large">
					<span v-html="formattedQuote"></span>
				</blockquote>
				<div class="quote-cite md-label-medium">— Pink Floyd 《The Wall》</div>
			</div>

			<!-- Focus Card -->
			<div class="bento-card col-span-5 md-card-tonal focus-card">
				<div>
					<h3 class="md-title-large focus-title">系统级程序设计与虚拟机演进</h3>
					<p class="md-body-medium focus-desc">
						深入研究 JVM 垃圾回收器、即时编译技术、内存模型以及 Linux 原生高性能网络 IO 栈。
					</p>
				</div>
				<div class="md-tags-row">
					<span class="md-assist-chip">Java</span>
					<span class="md-assist-chip">Kotlin</span>
					<span class="md-assist-chip">Rust</span>
					<span class="md-assist-chip">Linux</span>
					<span class="md-assist-chip">JVM Internal</span>
					<span class="md-assist-chip">Spring Boot</span>
				</div>
			</div>

			<!-- GitHub Activity Card -->
			<div class="bento-card col-span-12 md-card-tonal github-card">
				<div class="card-inner-header">
					<h3 class="md-title-large card-heading">GitHub 贡献图</h3>
					<a href="https://github.com/glowingstone124" target="_blank" rel="noopener" class="md-btn md-btn--text inline-link-btn">
						<span>GitHub @glowingstone124</span>
						<span class="md-icon sm" aria-hidden="true">open_in_new</span>
					</a>
				</div>
				<div class="github-scroll-box">
					<iframe
						class="github-frame"
						frameborder="0"
						src="https://git-graph.vercel.app/embed/glowingstone124?showColorLegend=true&showWeekdayLabels=true&showMonthLabels=true&showTotalCount=true&blockMargin=6&blockRadius=4&blockSize=17&fontSize=14&weekStart=0&year=2024"
						title="GitHub Contributions"
					></iframe>
				</div>
			</div>

			<!-- Workstation Rig Card -->
			<div class="bento-card col-span-6 md-card-tonal workstation-card">
				<h3 class="md-title-large card-heading">硬件环境</h3>
				<div class="spec-rows">
					<div class="spec-row md-body-medium">
						<span class="spec-key">便携终端</span>
						<span class="spec-value">MacBook Pro 16" (M3 Max · 36GB 统一内存)</span>
					</div>
					<div class="spec-row md-body-medium">
						<span class="spec-key">主力工作站</span>
						<span class="spec-value">AMD Ryzen 9 9900X + 192GB DDR5 平台</span>
					</div>
					<div class="spec-row md-body-medium">
						<span class="spec-key">系统偏好</span>
						<span class="spec-value">Debian / Rocky Linux / macOS Sequoia</span>
					</div>
				</div>
			</div>

			<!-- Code Metrics Card -->
			<div class="bento-card col-span-6 md-card-tonal metrics-card">
				<h3 class="md-title-large card-heading">代码统计</h3>
				<div class="metric-bars">
					<div class="metric-item">
						<div class="metric-labels md-body-small">
							<span class="lang-name">Java (Core &amp; JVM)</span>
							<span class="lang-lines">&ge; 25,000 行</span>
						</div>
						<div class="md-progress-track">
							<div class="md-progress-fill" style="width: 95%;"></div>
						</div>
					</div>

					<div class="metric-item">
						<div class="metric-labels md-body-small">
							<span class="lang-name">Kotlin (JVM &amp; Coroutines)</span>
							<span class="lang-lines">~9,000 行</span>
						</div>
						<div class="md-progress-track">
							<div class="md-progress-fill tertiary" style="width: 70%;"></div>
						</div>
					</div>

					<div class="metric-item">
						<div class="metric-labels md-body-small">
							<span class="lang-name">JavaScript / TypeScript</span>
							<span class="lang-lines">~3,000 行</span>
						</div>
						<div class="md-progress-track">
							<div class="md-progress-fill secondary" style="width: 45%;"></div>
						</div>
					</div>

					<div class="metric-item">
						<div class="metric-labels md-body-small">
							<span class="lang-name">C / C++ / Systems</span>
							<span class="lang-lines">~2,000 行</span>
						</div>
						<div class="md-progress-track">
							<div class="md-progress-fill" style="width: 35%;"></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'SpecsSection',
	props: {
		msg: {
			type: String,
			default: '',
		},
	},
	data() {
		return {
			signatureKey: 0,
		};
	},
	computed: {
		formattedQuote() {
			if (!this.msg) {
				return "I got electric light, and I got second sight.<br>Got amazing powers of observation.<br>And that is how I know,<br>When I try to get through on the telephone to you,<br>There'll be nobody home.";
			}
			return this.msg.replace(/\n/g, '<br>');
		},
	},
	methods: {
		replaySignature() {
			this.signatureKey += 1;
		},
	},
};
</script>

<style scoped>
.md-specs-section {
	width: 100%;
	padding: 8px 0 0;
}

.specs-header {
	margin-bottom: 18px;
}

.specs-heading {
	color: var(--md-sys-color-on-surface);
}

.specs-bento-grid {
	display: grid;
	grid-template-columns: repeat(12, 1fr);
	gap: 20px;
}

.col-span-12 { grid-column: span 12; }
.col-span-7 { grid-column: span 7; }
.col-span-6 { grid-column: span 6; }
.col-span-5 { grid-column: span 5; }

.bento-card {
	padding: 28px;
	border-radius: var(--md-shape-card, 24px);
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	gap: 16px;
}

.card-inner-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	flex-wrap: wrap;
}

.card-heading {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

.inline-link-btn {
	height: 32px;
	padding: 0 10px;
}

/* Signature Card */
.signature-card {
	text-align: center;
	padding: 44px 28px 36px;
	align-items: center;
	cursor: pointer;
}

.signature-wrapper {
	max-width: 480px;
	width: 100%;
	margin-bottom: 12px;
	transition: transform var(--md-duration-short) var(--md-easing-emphasized);
}

.signature-card:hover .signature-wrapper {
	transform: scale(1.02);
}

.signature-svg {
	width: 100%;
	height: auto;
	display: block;
	filter: var(--md-signature-filter, brightness(0.2));
}

.signature-caption {
	display: flex;
	align-items: center;
	gap: 10px;
	color: var(--md-sys-color-on-surface-variant);
	flex-wrap: wrap;
	justify-content: center;
}

.caption-brand {
	color: var(--md-sys-color-on-surface);
	font-weight: 600;
}

/* Quote Card */
.md-quote {
	margin: 0;
	line-height: 1.8;
	color: var(--md-sys-color-on-surface);
	font-style: italic;
	border-left: 4px solid var(--md-sys-color-primary);
	padding-left: 18px;
}

.quote-cite {
	color: var(--md-sys-color-on-surface-variant);
	text-align: right;
}

/* Focus Card */
.focus-title {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 8px;
}

.focus-desc {
	color: var(--md-sys-color-on-surface-variant);
	margin: 0;
}

.md-tags-row {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

/* GitHub */
.github-scroll-box {
	width: 100%;
	overflow-x: auto;
}

.github-frame {
	width: 100%;
	min-width: 780px;
	height: 190px;
	border: none;
	border-radius: var(--md-shape-md, 12px);
}

/* Workstation */
.spec-rows {
	display: flex;
	flex-direction: column;
	gap: 14px;
}

.spec-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-bottom: 10px;
	border-bottom: 1px solid var(--md-sys-color-outline-variant);
	gap: 12px;
}

.spec-key {
	color: var(--md-sys-color-on-surface-variant);
}

.spec-value {
	color: var(--md-sys-color-on-surface);
	font-weight: 500;
	text-align: right;
}

/* Code Metrics (M3 Linear Progress Bars) */
.metric-bars {
	display: flex;
	flex-direction: column;
	gap: 14px;
}

.metric-item {
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.metric-labels {
	display: flex;
	justify-content: space-between;
	color: var(--md-sys-color-on-surface);
}

.lang-lines {
	color: var(--md-sys-color-on-surface-variant);
}

.md-progress-track {
	width: 100%;
	height: 6px;
	background-color: var(--md-sys-color-secondary-container);
	border-radius: var(--md-shape-full);
	overflow: hidden;
}

.md-progress-fill {
	height: 100%;
	background-color: var(--md-sys-color-primary);
	border-radius: var(--md-shape-full);
}

.md-progress-fill.secondary {
	background-color: var(--md-sys-color-secondary);
}

.md-progress-fill.tertiary {
	background-color: var(--md-sys-color-tertiary);
}

@media screen and (max-width: 960px) {
	.col-span-7, .col-span-6, .col-span-5 {
		grid-column: span 12;
	}
	.spec-row {
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
	}
	.spec-value {
		text-align: left;
	}
}
</style>
