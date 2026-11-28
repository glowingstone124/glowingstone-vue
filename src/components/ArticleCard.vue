<template>
	<article
		class="md-article-card md-card-tonal interactive md-card-interactive md-state-layer"
		@click="navigateToArticle"
	>
		<!-- Card Media -->
		<div class="card-media">
			<img
				v-if="article.imagePath && article.imagePath !== 'none'"
				:src="article.imagePath"
				:alt="article.title"
				class="card-img"
				loading="lazy"
			/>
			<div v-else class="card-placeholder" :style="getGradientStyle(article.category)">
				<span class="md-assist-chip">{{ article.category || '文章' }}</span>
			</div>
		</div>

		<!-- Card Content -->
		<div class="card-content">
			<div class="card-meta">
				<span class="md-assist-chip">{{ getBadgeText(article.category) }}</span>
				<span v-if="article.date" class="md-label-small card-date">{{ article.date }}</span>
			</div>

			<h3 class="card-title md-title-large">{{ article.title }}</h3>

			<p class="card-abstract md-body-medium">{{ article.abstract }}</p>

			<div class="card-footer">
				<span class="read-more-link md-label-large">
					阅读全文
					<span class="md-icon sm arrow-icon" aria-hidden="true">arrow_forward</span>
				</span>
				<span v-if="article.ai_generated" class="md-assist-chip tertiary" title="此文章包含 AI 辅助内容">
					AI 辅助
				</span>
			</div>
		</div>
	</article>
</template>

<script>
import { useRouter } from 'vue-router';

export default {
	name: 'ArticleCard',
	props: {
		article: {
			type: Object,
			required: true,
		},
	},
	setup(props) {
		const router = useRouter();

		const navigateToArticle = () => {
			router.push(`/article/${props.article.id}`);
		};

		const getBadgeText = (cat) => {
			return cat || '文章';
		};

		const getGradientStyle = (cat) => {
			if (cat === '技术') {
				return { background: 'linear-gradient(135deg, #4F378B 0%, #6750A4 100%)' };
			}
			if (cat === '时事') {
				return { background: 'linear-gradient(135deg, #4A4458 0%, #625B71 100%)' };
			}
			if (cat === '闲聊') {
				return { background: 'linear-gradient(135deg, #633B48 0%, #7D5260 100%)' };
			}
			return { background: 'linear-gradient(135deg, #6750A4 0%, #7D5260 100%)' };
		};

		return {
			navigateToArticle,
			getBadgeText,
			getGradientStyle,
		};
	},
};
</script>

<style scoped>
.md-article-card {
	border-radius: var(--md-shape-card, 24px);
	overflow: hidden;
	display: flex;
	flex-direction: column;
	cursor: pointer;
}

.md-article-card:hover {
	box-shadow: var(--md-elevation-2);
}

.card-media {
	width: 100%;
	aspect-ratio: 16 / 9;
	overflow: hidden;
	background-color: var(--md-sys-color-surface-container-highest);
}

.card-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	transition: transform var(--md-duration-medium) var(--md-easing-emphasized);
}

.md-article-card:hover .card-img {
	transform: scale(1.04);
}

.card-placeholder {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
}

.card-content {
	padding: 20px;
	display: flex;
	flex-direction: column;
	gap: 10px;
	flex: 1;
}

.card-meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}

.card-date {
	color: var(--md-sys-color-on-surface-variant);
}

.card-title {
	color: var(--md-sys-color-on-surface);
	margin: 0;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
	transition: color var(--md-duration-short) var(--md-easing-standard);
}

.md-article-card:hover .card-title {
	color: var(--md-sys-color-primary);
}

.card-abstract {
	color: var(--md-sys-color-on-surface-variant);
	margin: 0 0 6px;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
	flex: 1;
}

.card-footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 8px;
}

.read-more-link {
	color: var(--md-sys-color-primary);
	display: inline-flex;
	align-items: center;
	gap: 4px;
}

.arrow-icon {
	transition: transform var(--md-duration-short) var(--md-easing-emphasized);
}

.md-article-card:hover .arrow-icon {
	transform: translateX(4px);
}
</style>
