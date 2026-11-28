<template>
	<div class="md-projects-page">
		<div class="projects-container">
			<header class="page-header">
				<h1 class="md-display-small page-title">开源项目</h1>
				<span class="md-assist-chip secondary">
					<span class="md-icon sm" aria-hidden="true">code</span>
					共 {{ filteredProjects.length }} 个
				</span>
			</header>

			<div class="controls-bar">
				<div class="md-search-bar projects-search-bar">
					<span class="md-icon" aria-hidden="true">search</span>
					<input
						v-model="searchQuery"
						type="text"
						placeholder="搜索项目名称、简介、语言或标签..."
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

				<div class="md-segmented-group" role="tablist" aria-label="按参与角色筛选">
					<button
						v-for="tab in filterTabs"
						:key="tab.value"
						type="button"
						class="md-segmented-btn"
						:class="{ selected: selectedRole === tab.value }"
						@click="selectedRole = tab.value"
					>
						<span v-if="selectedRole === tab.value" class="md-icon sm" aria-hidden="true">check</span>
						<span>{{ tab.label }}</span>
						<span class="seg-count">{{ getCount(tab.value) }}</span>
					</button>
				</div>
			</div>

			<div v-if="filteredProjects.length > 0" class="projects-grid">
				<ProjectCard
					v-for="proj in filteredProjects"
					:key="proj.owner + '/' + proj.repo"
					:project="proj"
				/>
			</div>

			<div v-else class="empty-state md-card-tonal">
				<span class="md-icon empty-icon" aria-hidden="true">search_off</span>
				<h3 class="md-title-large empty-title">未找到匹配的项目</h3>
				<p class="md-body-medium empty-desc">
					没有找到与 "{{ searchQuery }}" 相关的开源项目，请尝试其他关键词或重置筛选条件。
				</p>
				<button type="button" class="md-btn md-btn--filled" @click="resetFilters">
					<span class="md-icon sm" aria-hidden="true">refresh</span>
					重置筛选
				</button>
			</div>

			<VisitCounter />
		</div>
	</div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { projects as initialProjects, withLiveStats } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard.vue';
import VisitCounter from '@/components/VisitCounter.vue';

export default {
	name: 'ProjectsPage',
	components: {
		ProjectCard,
		VisitCounter,
	},
	setup() {
		const projectList = ref([...initialProjects]);
		const selectedRole = ref('all');
		const searchQuery = ref('');

		const filterTabs = [
			{ value: 'all', label: '全部' },
			{ value: 'Founder', label: '发起' },
			{ value: 'Contributor', label: '参与' },
		];

		const getCount = (role) => {
			if (role === 'all') return projectList.value.length;
			return projectList.value.filter((p) => p.role === role).length;
		};

		const resetFilters = () => {
			searchQuery.value = '';
			selectedRole.value = 'all';
		};

		const filteredProjects = computed(() => {
			const q = searchQuery.value.trim().toLowerCase();
			return projectList.value.filter((p) => {
				const matchesRole = selectedRole.value === 'all' || p.role === selectedRole.value;
				if (!matchesRole) return false;
				if (!q) return true;

				const haystack = [
					p.owner,
					p.repo,
					p.descriptionZh,
					p.description,
					p.language,
					...(p.tags || []),
				]
					.filter(Boolean)
					.join(' ')
					.toLowerCase();

				return haystack.includes(q);
			});
		});

		onMounted(async () => {
			projectList.value = await withLiveStats(initialProjects);
		});

		return {
			projectList,
			selectedRole,
			searchQuery,
			filterTabs,
			getCount,
			resetFilters,
			filteredProjects,
		};
	},
};
</script>

<style scoped>
.md-projects-page {
	width: 100%;
	padding: 16px 0 40px;
}

.projects-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.page-header {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-bottom: 24px;
	flex-wrap: wrap;
}

.page-title {
	color: var(--md-sys-color-on-surface);
}

.controls-bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	flex-wrap: wrap;
	margin-bottom: 28px;
}

.projects-search-bar {
	flex: 1;
	min-width: 240px;
	max-width: 480px;
}

.seg-count {
	opacity: 0.75;
	font-size: 12px;
}

.projects-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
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

@media screen and (max-width: 480px) {
	.projects-grid {
		grid-template-columns: 1fr;
	}
	.projects-search-bar {
		max-width: 100%;
	}
}
</style>
