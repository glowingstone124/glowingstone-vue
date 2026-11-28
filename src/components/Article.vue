<template>
	<div class="md-article-page">
		<!-- M3 Linear Reading Progress Indicator -->
		<div class="reading-progress-track" role="progressbar" :aria-valuenow="Math.round(scrollProgress)" aria-valuemin="0" aria-valuemax="100">
			<div class="reading-progress-bar" :style="{ width: scrollProgress + '%' }"></div>
		</div>

		<div class="article-reader-container">
			<!-- Top Breadcrumb Navigation -->
			<div class="article-top-nav">
				<router-link to="/archive" class="md-btn md-btn--tonal back-btn">
					<span class="md-icon sm" aria-hidden="true">arrow_back</span>
					<span>全部文章</span>
				</router-link>
				<span class="md-assist-chip article-id-chip">{{ articleId }}</span>
			</div>

			<!-- Article Header -->
			<header class="article-header">
				<div class="header-meta-row">
					<span class="md-assist-chip primary">{{ articleCategory }}</span>
					<span class="md-assist-chip">{{ articleDate }}</span>
					<span v-if="ai_gen" class="md-assist-chip tertiary">AI 辅助内容</span>
				</div>

				<h1 class="article-main-title md-display-small">{{ articleTitle }}</h1>

				<div class="article-stats-bar md-body-small">
					<div class="stats-left">
						<span class="author-label">作者: <strong>Glowingstone</strong></span>
						<span class="meta-dot">·</span>
						<span>{{ wordCount }} 字</span>
						<span class="meta-dot">·</span>
						<span>约 {{ Math.max(1, Math.ceil(wordCount / 400)) }} 分钟阅读</span>
					</div>

					<a
						class="md-btn md-btn--text feedback-btn"
						href="https://github.com/glowingstone124/glowingstone-vue/issues/new"
						target="_blank"
						rel="noopener"
					>
						<span class="md-icon sm" aria-hidden="true">forum</span>
						在 GitHub 提交讨论
					</a>
				</div>

				<!-- Cover Image Banner -->
				<div v-if="coverImage && coverImage !== 'none'" class="article-cover-banner">
					<img :src="coverImage" :alt="articleTitle" class="cover-banner-img" />
				</div>
			</header>

			<!-- Markdown Content Body -->
			<main class="article-content-body">
				<div class="md-markdown" v-html="output"></div>
			</main>

			<!-- Reader Footer Navigation -->
			<footer class="article-reader-footer">
				<router-link to="/archive" class="md-btn md-btn--tonal">
					<span class="md-icon sm" aria-hidden="true">arrow_back</span>
					<span>返回所有文章</span>
				</router-link>
				<button type="button" class="md-btn md-btn--filled" @click="scrollToTop">
					<span class="md-icon sm" aria-hidden="true">arrow_upward</span>
					<span>回到顶部</span>
				</button>
			</footer>
		</div>

		<VisitCounter />
	</div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { marked } from 'marked';
import hljs from 'highlight.js';
import matter from 'gray-matter';
import 'highlight.js/styles/github-dark.css';
import 'katex/dist/katex.min.css';
import katex from 'katex';
import VisitCounter from "@/components/VisitCounter.vue";

export default {
	name: 'ArticleReader',
	components: { VisitCounter },
	setup() {
		const route = useRoute();
		const articleId = ref(null);
		const output = ref('');
		const ai_gen = ref(false);
		const articleTitle = ref('');
		const articleCategory = ref('技术');
		const articleDate = ref('October 2026');
		const coverImage = ref(null);
		const wordCount = ref(0);
		const scrollProgress = ref(0);

		const handleScroll = () => {
			const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
			if (totalHeight > 0) {
				scrollProgress.value = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
			}
		};

		const scrollToTop = () => {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		};

		const setupMarkdownRenderer = () => {
			const renderer = new marked.Renderer();

			renderer.code = function({ text, lang }) {
				const validLang = hljs.getLanguage(lang) ? lang : 'plaintext';
				const highlighted = hljs.highlight(text, { language: validLang }).value;
				return `
					<div class="md-code-block">
						<div class="md-code-header">
							<span class="md-code-lang">${validLang}</span>
						</div>
						<pre class="hljs"><code class="language-${validLang}">${highlighted}</code></pre>
					</div>
				`;
			};

			renderer.image = function({ href, title, text }) {
				return `<div class="md-image-figure"><img src="${href}" alt="${text || ''}" title="${title || ''}" class="md-post-img" /><span class="md-img-caption">${text || ''}</span></div>`;
			};

			marked.setOptions({
				renderer: renderer,
				gfm: true,
				breaks: true,
			});
		};

		const renderMathFormulas = () => {
			nextTick(() => {
				const container = document.querySelector('.md-markdown');
				if (!container) return;

				const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
				const nodes = [];
				let currentNode;
				while ((currentNode = walker.nextNode())) {
					nodes.push(currentNode);
				}

				for (const node of nodes) {
					if (node.parentElement && (node.parentElement.tagName === 'CODE' || node.parentElement.tagName === 'PRE')) {
						continue;
					}
					const text = node.nodeValue;
					if (!text) continue;

					if (text.includes('$$')) {
						const parts = text.split('$$');
						if (parts.length >= 3) {
							const span = document.createElement('span');
							for (let i = 0; i < parts.length; i++) {
								if (i % 2 === 1) {
									try {
										const mathSpan = document.createElement('span');
										katex.render(parts[i], mathSpan, { displayMode: true, throwOnError: false });
										span.appendChild(mathSpan);
									} catch (e) {
										span.appendChild(document.createTextNode('$$' + parts[i] + '$$'));
									}
								} else if (parts[i]) {
									span.appendChild(document.createTextNode(parts[i]));
								}
							}
							if (node.parentNode) {
								node.parentNode.replaceChild(span, node);
							}
							continue;
						}
					}

					if (text.includes('$')) {
						const regex = /\$([^$\n]+)\$/g;
						if (regex.test(text)) {
							const span = document.createElement('span');
							let lastIdx = 0;
							regex.lastIndex = 0;
							let match;
							while ((match = regex.exec(text)) !== null) {
								if (match.index > lastIdx) {
									span.appendChild(document.createTextNode(text.substring(lastIdx, match.index)));
								}
								try {
									const mathSpan = document.createElement('span');
									katex.render(match[1], mathSpan, { displayMode: false, throwOnError: false });
									span.appendChild(mathSpan);
								} catch (e) {
									span.appendChild(document.createTextNode(match[0]));
								}
								lastIdx = regex.lastIndex;
							}
							if (lastIdx < text.length) {
								span.appendChild(document.createTextNode(text.substring(lastIdx)));
							}
							if (node.parentNode) {
								node.parentNode.replaceChild(span, node);
							}
						}
					}
				}
			});
		};

		const loadMarkdownContent = async () => {
			if (!articleId.value) return;
			try {
				const file = await import(`@root/public/articles/${articleId.value}`);
				const parsed = matter(file.default);

				articleTitle.value = parsed.data.title || articleId.value;
				ai_gen.value = parsed.data.ai_generated || false;
				coverImage.value = (parsed.data.picture && parsed.data.picture !== 'none') ? parsed.data.picture : null;
				articleDate.value = parsed.data.date || 'October 2026';

				switch (parsed.data.category) {
					case 0: articleCategory.value = '技术'; break;
					case 1: articleCategory.value = '闲聊'; break;
					case 2: articleCategory.value = '时事'; break;
					case 3: articleCategory.value = '文章/小说'; break;
					default: articleCategory.value = '技术';
				}

				const rawContent = parsed.content;
				wordCount.value = rawContent.replace(/[\s\p{P}]/gu, '').length;

				output.value = marked(rawContent);
				document.title = `${articleTitle.value} · Glowingstone`;

				renderMathFormulas();
			} catch (err) {
				console.error("Failed to load article:", err);
				output.value = `<div class="error-msg">未能成功加载文章内容: ${err.message}</div>`;
			}
		};

		watch(
			() => route.params.articleId,
			(newId) => {
				if (newId) {
					articleId.value = newId;
					loadMarkdownContent();
				}
			}
		);

		onMounted(() => {
			setupMarkdownRenderer();
			articleId.value = route.params.articleId;
			loadMarkdownContent();
			window.addEventListener('scroll', handleScroll, { passive: true });
		});

		onBeforeUnmount(() => {
			window.removeEventListener('scroll', handleScroll);
		});

		return {
			articleId,
			articleTitle,
			articleCategory,
			articleDate,
			coverImage,
			ai_gen,
			output,
			wordCount,
			scrollProgress,
			scrollToTop,
		};
	},
};
</script>

<style scoped>
.md-article-page {
	width: 100%;
	padding: 12px 0 40px;
}

/* M3 Linear Reading Progress Indicator */
.reading-progress-track {
	position: fixed;
	top: 0;
	left: var(--md-rail-width, 88px);
	right: 0;
	height: 4px;
	background-color: var(--md-sys-color-secondary-container);
	z-index: 999;
}

.reading-progress-bar {
	height: 100%;
	background-color: var(--md-sys-color-primary);
	transition: width 100ms ease-out;
}

.article-reader-container {
	max-width: 860px;
	margin: 0 auto;
	padding: 0 24px;
}

.article-top-nav {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	margin-bottom: 24px;
	flex-wrap: wrap;
}

.back-btn {
	height: 36px;
	padding: 0 18px;
}

.article-id-chip {
	font-family: var(--md-font-mono);
}

.article-header {
	margin-bottom: 36px;
}

.header-meta-row {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 8px;
	margin-bottom: 16px;
}

.article-main-title {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 20px;
}

.article-stats-bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-bottom: 20px;
	border-bottom: 1px solid var(--md-sys-color-outline-variant);
	color: var(--md-sys-color-on-surface-variant);
	flex-wrap: wrap;
	gap: 12px;
}

.stats-left {
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}

.author-label strong {
	color: var(--md-sys-color-on-surface);
}

.meta-dot {
	opacity: 0.6;
}

.feedback-btn {
	height: 36px;
}

.article-cover-banner {
	margin-top: 28px;
	border-radius: var(--md-shape-card, 24px);
	overflow: hidden;
	box-shadow: var(--md-elevation-2);
}

.cover-banner-img {
	width: 100%;
	max-height: 480px;
	object-fit: cover;
	display: block;
}

.article-content-body {
	margin-bottom: 48px;
}

/* Material 3 Markdown Typography */
:deep(.md-markdown) {
	font-size: 16px;
	line-height: 1.8;
	color: var(--md-sys-color-on-surface);
}

:deep(.md-markdown p) {
	margin: 0 0 20px;
	color: var(--md-sys-color-on-surface);
}

:deep(.md-markdown h2) {
	font-size: 26px;
	line-height: 34px;
	font-weight: 500;
	color: var(--md-sys-color-on-surface);
	margin: 40px 0 16px;
}

:deep(.md-markdown h3) {
	font-size: 20px;
	line-height: 28px;
	font-weight: 500;
	color: var(--md-sys-color-on-surface);
	margin: 32px 0 14px;
}

:deep(.md-markdown a) {
	color: var(--md-sys-color-primary);
	text-decoration: underline;
}

:deep(.md-markdown blockquote) {
	margin: 24px 0;
	padding: 16px 20px;
	background-color: var(--md-sys-color-surface-container);
	border-left: 4px solid var(--md-sys-color-primary);
	border-radius: 0 var(--md-shape-lg, 16px) var(--md-shape-lg, 16px) 0;
	color: var(--md-sys-color-on-surface-variant);
}

:deep(.md-markdown blockquote p) {
	margin: 0;
	color: var(--md-sys-color-on-surface-variant);
}

:deep(.md-markdown ul),
:deep(.md-markdown ol) {
	margin: 0 0 20px;
	padding-left: 24px;
}

:deep(.md-markdown li) {
	margin-bottom: 8px;
	color: var(--md-sys-color-on-surface);
}

:deep(.md-markdown table) {
	width: 100%;
	border-collapse: collapse;
	margin: 28px 0;
	border-radius: var(--md-shape-lg, 16px);
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container-low);
}

:deep(.md-markdown th),
:deep(.md-markdown td) {
	padding: 12px 16px;
	text-align: left;
	border-bottom: 1px solid var(--md-sys-color-outline-variant);
	font-size: 14px;
}

:deep(.md-markdown th) {
	background-color: var(--md-sys-color-surface-container);
	font-weight: 600;
	color: var(--md-sys-color-on-surface);
}

:deep(.md-markdown tr:last-child td) {
	border-bottom: none;
}

/* M3 Code Blocks */
:deep(.md-code-block) {
	margin: 28px 0;
	background-color: #1e1f22;
	border-radius: var(--md-shape-lg, 16px);
	overflow: hidden;
	box-shadow: var(--md-elevation-1);
}

:deep(.md-code-header) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 8px 16px;
	background-color: #2b2d30;
}

:deep(.md-code-lang) {
	font-size: 12px;
	line-height: 16px;
	font-weight: 500;
	letter-spacing: 0.5px;
	color: #c4c6d0;
	text-transform: uppercase;
	font-family: var(--md-font-mono);
}

:deep(.md-code-block pre) {
	margin: 0;
	padding: 16px 20px;
	overflow-x: auto;
	background-color: #1e1f22 !important;
}

:deep(.md-code-block code) {
	font-family: var(--md-font-mono);
	font-size: 14px;
	line-height: 1.6;
}

/* Inline Code */
:deep(.md-markdown :not(pre) > code) {
	padding: 2px 6px;
	background-color: var(--md-sys-color-surface-container-high);
	border-radius: var(--md-shape-xs, 4px);
	font-family: var(--md-font-mono);
	font-size: 14px;
	color: var(--md-sys-color-tertiary);
}

/* Images in Markdown */
:deep(.md-image-figure) {
	margin: 28px 0;
	text-align: center;
}

:deep(.md-post-img) {
	max-width: 100%;
	border-radius: var(--md-shape-lg, 16px);
	box-shadow: var(--md-elevation-1);
	display: inline-block;
}

:deep(.md-img-caption) {
	display: block;
	margin-top: 8px;
	font-size: 12px;
	color: var(--md-sys-color-on-surface-variant);
}

.article-reader-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 28px;
	border-top: 1px solid var(--md-sys-color-outline-variant);
	gap: 12px;
	flex-wrap: wrap;
}

@media screen and (max-width: 959px) {
	.reading-progress-track {
		top: var(--md-topbar-height, 64px);
		left: 0;
	}
}

@media screen and (max-width: 768px) {
	.article-main-title {
		font-size: 28px;
		line-height: 36px;
	}
}
</style>
