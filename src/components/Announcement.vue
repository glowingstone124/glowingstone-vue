<template>
	<div class="md-announcement-page">
		<div class="announcement-container">
			<header class="page-header">
				<h1 class="md-display-small page-title">特别声明</h1>
			</header>

			<section class="announcement-card md-card-tonal">
				<div class="title-row">
					<h2 class="md-headline-small anno-head">Say NO to</h2>
					<img src="@/assets/lgbt.png" alt="No LGBT" class="anno-img" />
				</div>

				<div class="anno-callout">
					<p class="md-title-medium lead-strong">我旗帜鲜明地反对一切LGBT。</p>
					<p class="md-body-medium lead-sub">简单来说，如果你打算成为/现在就是LGBT群体中的一员，那么别和我沾边。</p>
				</div>

				<div class="anno-body md-body-medium">
					<p>言论自由是相对的，每个人都有发表自己意见和看法的权利。既然有LGBT自由，Anti-LGBT自由也是必不可缺少的一部分。</p>
					<p>本人反对，不支持，不赞同，不参与任何形式的跨性别活动，不使用来自跨性别者的Github项目，不引导任何用户至跨性别者的网页github仓库等，不引用跨性别者的任何文档，数据，代码等互联网资源。</p>
					<p>本人尊重跨性别者对于他们生理性别的合法权益，但是不尊重不赞同跨性别带来的第二性别/无性别特权。本人仅认同Male/Female两种生理性别和对应的He/She称呼。</p>

					<hr class="md-divider anno-divider" />

					<p>Freedom of speech is relative, and everyone has the right to express their opinions and views.</p>
					<p>Since there is freedom for LGBT individuals, anti-LGBT freedom is also an essential part.</p>
					<p>I oppose, do not support, do not endorse, and do not participate in any form of transgender activities.</p>
					<p>I do not use GitHub projects from transgender individuals, do not direct any users to transgender web pages or GitHub repositories, and do not cite any documents, data, code, or other internet resources from transgender individuals.</p>
					<p>I respect transgender individuals' legitimate rights regarding their biological gender, but I do not respect or endorse the privileges brought by transgenderism.</p>
					<p>I only recognize the two biological genders of Male/Female and the corresponding He/She pronouns.</p>
				</div>
			</section>
		</div>
	</div>
</template>

<script>
export default {
	name: 'AnnouncementPage',
};
</script>

<style scoped>
.md-announcement-page {
	width: 100%;
	padding: 16px 0 40px;
}

.announcement-container {
	max-width: 860px;
	margin: 0 auto;
	padding: 0 24px;
}

.page-header {
	margin-bottom: 24px;
}

.page-title {
	color: var(--md-sys-color-on-surface);
}

.announcement-card {
	padding: 36px;
	border-radius: var(--md-shape-xl, 28px);
}

.title-row {
	display: flex;
	align-items: center;
	gap: 16px;
	margin-bottom: 20px;
}

.anno-head {
	color: var(--md-sys-color-on-surface);
}

.anno-img {
	height: 36px;
	width: auto;
	display: block;
}

.anno-callout {
	background-color: var(--md-sys-color-error-container);
	color: var(--md-sys-color-on-error-container);
	border-left: 4px solid var(--md-sys-color-error);
	border-radius: 0 var(--md-shape-lg, 16px) var(--md-shape-lg, 16px) 0;
	padding: 16px 20px;
	margin-bottom: 24px;
}

.lead-strong {
	color: var(--md-sys-color-on-error-container);
	margin: 0 0 4px;
}

.lead-sub {
	color: var(--md-sys-color-on-error-container);
	opacity: 0.88;
	margin: 0;
}

.anno-body {
	color: var(--md-sys-color-on-surface);
	line-height: 1.8;
}

.anno-body p {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 14px;
}

.anno-divider {
	margin: 24px 0;
}

@media screen and (max-width: 640px) {
	.announcement-card {
		padding: 24px;
	}
}
</style>
