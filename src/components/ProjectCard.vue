<template>
	<article class="project-card md-card-tonal interactive md-card-interactive md-state-layer">
		<div class="project-top">
			<div class="repo-identity">
				<span class="md-icon repo-icon" aria-hidden="true">folder_code</span>
				<div class="repo-title-wrap">
					<span class="repo-owner md-body-small">{{ project.owner }} /</span>
					<h3 class="repo-name md-title-large">{{ project.repo }}</h3>
				</div>
			</div>

			<div class="badge-cluster">
				<span v-if="project.archived" class="md-assist-chip">
					已归档
				</span>
				<span
					class="md-assist-chip role-chip"
					:class="project.role === 'Founder' ? 'primary' : 'tertiary'"
				>
					<span class="md-icon sm filled" aria-hidden="true">
						{{ project.role === 'Founder' ? 'flag' : 'handshake' }}
					</span>
					<span>{{ project.roleLabel }} · {{ project.role }}</span>
				</span>
			</div>
		</div>

		<p class="project-desc md-body-medium">{{ project.descriptionZh }}</p>
		<p v-if="project.description" class="project-desc-en md-body-small">{{ project.description }}</p>

		<div v-if="project.tags && project.tags.length" class="project-tags">
			<span v-for="tag in project.tags" :key="tag" class="project-tag md-label-small">
				{{ tag }}
			</span>
		</div>

		<div class="project-bottom">
			<div class="project-meta md-label-medium">
				<span v-if="project.language" class="meta-item">
					<span class="lang-dot" :style="{ backgroundColor: langColor(project.language) }"></span>
					{{ project.language }}
				</span>
				<span class="meta-item">
					<span class="md-icon sm" aria-hidden="true">star</span>
					{{ project.stars }}
				</span>
				<span class="meta-item">
					<span class="md-icon sm" aria-hidden="true">fork_right</span>
					{{ project.forks }}
				</span>
			</div>

			<div class="project-actions">
				<a
					v-if="project.homepage"
					:href="project.homepage"
					target="_blank"
					rel="noopener"
					class="md-btn md-btn--text project-btn"
				>
					<span class="md-icon sm" aria-hidden="true">
						{{ project.homepageLabel === '文档' ? 'menu_book' : 'public' }}
					</span>
					{{ project.homepageLabel || '访问' }}
				</a>
				<a
					:href="project.url"
					target="_blank"
					rel="noopener"
					class="md-btn md-btn--filled project-btn"
				>
					<span class="md-icon sm" aria-hidden="true">open_in_new</span>
					GitHub
				</a>
			</div>
		</div>
	</article>
</template>

<script>
export default {
	name: 'ProjectCard',
	props: {
		project: {
			type: Object,
			required: true,
		},
	},
	methods: {
		langColor(language) {
			const map = {
				Java: '#b07219',
				C: '#555555',
				Kotlin: '#A97BFF',
				Rust: '#dea584',
				JavaScript: '#f1e05a',
				TypeScript: '#3178c6',
				Vue: '#41b883',
				Go: '#00ADD8',
				HTML: '#e34c26',
			};
			return map[language] || '#607d8b';
		},
	},
};
</script>

<style scoped>
.project-card {
	padding: 24px;
	display: flex;
	flex-direction: column;
	gap: 14px;
}

.project-top {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12px;
	flex-wrap: wrap;
}

.repo-identity {
	display: flex;
	align-items: center;
	gap: 12px;
	min-width: 0;
}

.repo-icon {
	width: 44px;
	height: 44px;
	border-radius: var(--md-shape-lg, 16px);
	background-color: var(--md-sys-color-secondary-container);
	color: var(--md-sys-color-on-secondary-container);
}

.repo-title-wrap {
	display: flex;
	flex-direction: column;
	min-width: 0;
}

.repo-owner {
	color: var(--md-sys-color-on-surface-variant);
	font-family: var(--md-font-mono);
}

.repo-name {
	color: var(--md-sys-color-on-surface);
	word-break: break-word;
}

.badge-cluster {
	display: flex;
	align-items: center;
	gap: 6px;
	flex-wrap: wrap;
	flex-shrink: 0;
}

.role-chip {
	flex-shrink: 0;
}

.project-desc {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

.project-desc-en {
	color: var(--md-sys-color-on-surface-variant);
	margin: -6px 0 0;
}

.project-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.project-tag {
	padding: 4px 10px;
	border-radius: var(--md-shape-sm, 8px);
	background-color: var(--md-sys-color-surface-container-highest);
	color: var(--md-sys-color-on-surface-variant);
}

.project-bottom {
	margin-top: auto;
	padding-top: 12px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	flex-wrap: wrap;
}

.project-meta {
	display: flex;
	align-items: center;
	gap: 16px;
	color: var(--md-sys-color-on-surface-variant);
}

.meta-item {
	display: inline-flex;
	align-items: center;
	gap: 4px;
}

.lang-dot {
	width: 10px;
	height: 10px;
	border-radius: 50%;
	display: inline-block;
}

.project-actions {
	display: flex;
	align-items: center;
	gap: 8px;
}

.project-btn {
	height: 36px;
	padding: 0 16px;
}
</style>
