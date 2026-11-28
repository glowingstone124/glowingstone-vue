<template>
	<div class="md-journals-section">
		<header class="journals-header">
			<h2 class="md-headline-medium journals-heading">小记与便签</h2>
			<span class="md-assist-chip secondary">{{ journals.length }} 则</span>
		</header>

		<div class="journals-grid">
			<article
				v-for="journal in journals"
				:key="journal.id"
				class="md-note-card md-card-tonal interactive md-card-interactive md-state-layer"
			>
				<div class="note-top-bar">
					<span class="md-assist-chip primary">#{{ String(journal.id).padStart(2, '0') }}</span>
					<span class="md-label-small note-time">{{ journal.time }}</span>
				</div>

				<h3 class="md-title-large note-title">{{ journal.title }}</h3>

				<div class="note-content md-body-medium" v-html="journal.content"></div>
			</article>
		</div>
	</div>
</template>

<script>
import { marked } from 'marked';
import fm from 'front-matter';

export default {
	name: 'JournalsSection',
	data() {
		return {
			journals: [],
		};
	},
	created() {
		this.loadJournals();
	},
	methods: {
		loadJournals() {
			try {
				const context = require.context('@root/public/journals', true, /\.md$/);
				const journalFiles = context.keys();
				let count = 0;
				this.journals = journalFiles.map((key) => {
					const fileContent = context(key);
					const data = fm(fileContent);
					count += 1;
					return {
						title: data.attributes.title || '便签',
						time: data.attributes.time || '2026年',
						content: marked.parse(data.body),
						length: data.body ? data.body.length : 0,
						id: count,
					};
				});
			} catch (err) {
				console.error('Failed to load journals:', err);
			}
		},
	},
};
</script>

<style scoped>
.md-journals-section {
	width: 100%;
	padding: 8px 0 0;
}

.journals-header {
	display: flex;
	align-items: center;
	gap: 12px;
	margin-bottom: 18px;
}

.journals-heading {
	color: var(--md-sys-color-on-surface);
}

.journals-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
	gap: 20px;
}

.md-note-card {
	padding: 24px;
	border-radius: var(--md-shape-card, 24px);
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.note-top-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.note-time {
	color: var(--md-sys-color-on-surface-variant);
}

.note-title {
	color: var(--md-sys-color-on-surface);
	margin: 0;
}

:deep(.note-content) {
	color: var(--md-sys-color-on-surface-variant);
	flex: 1;
}

:deep(.note-content p) {
	margin: 0 0 10px;
	color: var(--md-sys-color-on-surface-variant);
}

:deep(.note-content p:last-child) {
	margin-bottom: 0;
}
</style>
