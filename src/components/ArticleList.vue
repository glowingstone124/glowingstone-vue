<template>
	<div class="md-archive-page">
		<div class="archive-container">
			<header class="archive-header">
				<h1 class="md-display-small archive-title">文章归档</h1>
				<span class="md-assist-chip secondary">
					<span class="md-icon sm" aria-hidden="true">library_books</span>
					共 {{ filteredArticles.length }} 篇
				</span>
			</header>

			<!-- Filter & Search Console -->
			<div class="filter-bar">
				<div class="md-search-bar archive-search-bar">
					<span class="md-icon" aria-hidden="true">search</span>
					<input
						v-model="searchQuery"
						type="text"
						placeholder="搜索文章标题、摘要或关键词..."
					/>
					<button
						v-if="searchQuery"
						type="button"
						class="md-icon-btn"
						aria-label="清除搜索"
						@click="searchQuery = ''"
					>
						<span class="md-icon sm" aria-hidden="true">close</span>
					</button>
				</div>

				<div class="category-chips" role="tablist" aria-label="按分类筛选">
					<button
						v-for="cat in categories"
						:key="cat"
						type="button"
						class="md-chip"
						:class="{ selected: selectedCategory === cat }"
						@click="selectedCategory = cat"
					>
						<span v-if="selectedCategory === cat" class="md-icon sm" aria-hidden="true">check</span>
						<span>{{ cat }}</span>
						<span class="cat-count">{{ getCategoryCount(cat) }}</span>
					</button>
				</div>
			</div>

			<!-- 3-Column Grid of Articles -->
			<div v-if="filteredArticles.length > 0" class="articles-grid">
				<ArticleCard
					v-for="article in filteredArticles"
					:key="article.id"
					:article="article"
				/>
			</div>

			<!-- Empty Search State -->
			<div v-else class="empty-state md-card-tonal">
				<span class="md-icon empty-icon" aria-hidden="true">search_off</span>
				<h3 class="md-title-large empty-title">未找到匹配的内容</h3>
				<p class="md-body-medium empty-desc">
					没有找到与 "{{ searchQuery }}" 相关的文章，建议尝试其他关键词或更换分类。
				</p>
				<button type="button" class="md-btn md-btn--filled" @click="resetFilters">
					<span class="md-icon sm" aria-hidden="true">refresh</span>
					重置筛选条件
				</button>
			</div>

			<VisitCounter />
		</div>
	</div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import path from 'path';
import fm from "front-matter";
import ArticleCard from "@/components/ArticleCard.vue";
import VisitCounter from "@/components/VisitCounter.vue";

export default {
	name: 'ArticleList',
	components: { VisitCounter, ArticleCard },
	setup() {
		const route = useRoute();
		const articles = ref([]);
		const searchQuery = ref('');
		const selectedCategory = ref('全部');

		const categories = ['全部', '技术', '闲聊', '时事', '文章/小说'];

		const getCategoryCount = (cat) => {
			if (cat === '全部') return articles.value.length;
			return articles.value.filter((a) => a.category === cat).length;
		};

		const resetFilters = () => {
			searchQuery.value = '';
			selectedCategory.value = '全部';
		};

		watch(
			() => route.query,
			(query) => {
				if (query.q) {
					searchQuery.value = query.q;
				}
				if (query.category && categories.includes(query.category)) {
					selectedCategory.value = query.category;
				}
			},
			{ immediate: true }
		);

		const filteredArticles = computed(() => {
			return articles.value.filter((article) => {
				const matchesCat =
					selectedCategory.value === '全部' ||
					article.category === selectedCategory.value;

				const q = searchQuery.value.trim().toLowerCase();
				if (!q) return matchesCat;

				const matchesQuery =
					article.title.toLowerCase().includes(q) ||
					article.abstract.toLowerCase().includes(q) ||
					article.id.toLowerCase().includes(q);

				return matchesCat && matchesQuery;
			});
		});

		onMounted(async () => {
			try {
				const files = require.context("@root/public/articles/", true, /\.md$/);
				const filelist = files.keys();

				for (const key of filelist) {
					const data = fm(files(key));
					const fileName = path.basename(key);

					let imagePath = '/default.jpg';
					const picture = data.attributes.picture;
					const ai = data.attributes.ai_generated;
					let category = '';

					switch (data.attributes.category) {
						case 0:
							category = '技术';
							break;
						case 1:
							category = '闲聊';
							break;
						case 2:
							category = '时事';
							break;
						case 3:
							category = '文章/小说';
							break;
						default:
							category = '技术';
					}

					if (picture && picture !== "none") {
						imagePath = picture;
					}

					articles.value.push({
						id: fileName,
						title: data.attributes.title || fileName,
						abstract: data.attributes.abstract || '暂无摘要描述。',
						imagePath: imagePath,
						category: category,
						ai_generated: ai,
						date: data.attributes.date || '2026年10月',
					});
				}
			} catch (err) {
				console.error("Failed to load article list:", err);
			}
		});

		return {
			articles,
			searchQuery,
			selectedCategory,
			categories,
			filteredArticles,
			getCategoryCount,
			resetFilters,
		};
	},
};
</script>

<style scoped>
.md-archive-page {
	width: 100%;
	padding: 16px 0 40px;
}

.archive-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.archive-header {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-bottom: 24px;
	flex-wrap: wrap;
}

.archive-title {
	color: var(--md-sys-color-on-surface);
}

.filter-bar {
	display: flex;
	flex-direction: column;
	gap: 16px;
	margin-bottom: 32px;
}

.archive-search-bar {
	max-width: 560px;
}

.category-chips {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.cat-count {
	font-size: 12px;
	opacity: 0.75;
}

.articles-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
}

.empty-state {
	text-align: center;
	padding: 64px 24px;
	border-radius: var(--md-shape-xl, 28px);
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12px;
}

.empty-icon {
	font-size: 48px;
	color: var(--md-sys-color-on-surface-variant);
}

.empty-title {
	color: var(--md-sys-color-on-surface);
}

.empty-desc {
	color: var(--md-sys-color-on-surface-variant);
	max-width: 480px;
	margin-bottom: 8px;
}

@media screen and (max-width: 1024px) {
	.articles-grid {
		grid-template-columns: repeat(2, 1fr);
	}
}

@media screen and (max-width: 640px) {
	.articles-grid {
		grid-template-columns: 1fr;
	}
}
</style>
