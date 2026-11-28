<template>
	<footer class="md-footer">
		<div class="footer-container">
			<div class="footer-directory">
				<div class="directory-col">
					<h4 class="col-title md-title-small">栏目</h4>
					<ul class="col-links md-body-medium">
						<li><router-link to="/">最新文章</router-link></li>
						<li><router-link to="/archive?category=技术">技术架构</router-link></li>
						<li><router-link to="/archive?category=闲聊">个人随笔</router-link></li>
						<li><router-link to="/archive?category=时事">最新动态</router-link></li>
					</ul>
				</div>
				<div class="directory-col">
					<h4 class="col-title md-title-small">探索与发现</h4>
					<ul class="col-links md-body-medium">
						<li><router-link to="/projects">开源项目</router-link></li>
						<li><router-link to="/gallery">画廊</router-link></li>
						<li><router-link to="/about">关于萤石</router-link></li>
						<li><router-link to="/announcement">特别声明</router-link></li>
					</ul>
				</div>
				<div class="directory-col">
					<h4 class="col-title md-title-small">工程与开源</h4>
					<ul class="col-links md-body-medium">
						<li><a href="https://github.com/glowingstone124" target="_blank" rel="noopener">GitHub 个人主页</a></li>
						<li><a href="https://github.com/glowingstone124/glowingstone-vue" target="_blank" rel="noopener">博客仓库源码</a></li>
						<li><a href="https://github.com/glowingstone124/lamp-vm" target="_blank" rel="noopener">lamp-vm</a></li>
						<li><a href="https://github.com/KasugaLibGroup/KasugaLibNext" target="_blank" rel="noopener">KasugaLibNext</a></li>
						<li><a href="https://bucket.glowingstone.cn" target="_blank" rel="noopener">静态资源存储桶</a></li>
					</ul>
				</div>
			</div>

			<hr class="md-divider" />

			<div class="footer-bottom md-body-small">
				<div class="copyright-line">
					Copyright &copy; 2026 glowingstone. Material Design 3.
				</div>
				<div class="legal-links">
					<router-link to="/about">关于</router-link>
					<span class="sep">·</span>
					<router-link to="/projects">项目</router-link>
					<span class="sep">·</span>
					<router-link to="/archive">文章归档</router-link>
					<span class="sep">·</span>
					<a href="https://github.com/glowingstone124" target="_blank" rel="noopener">反馈交流</a>
				</div>
			</div>
		</div>
	</footer>
</template>

<script>
export default {
	name: 'AppFooter',
	props: {
		Footermsg: {
			type: String,
			default: 'Material Design 3 · glowingstone blog',
		},
	},
};
</script>

<style scoped>
.md-footer {
	width: 100%;
	background-color: var(--md-sys-color-surface-container);
	border-radius: var(--md-shape-xl, 28px) var(--md-shape-xl, 28px) 0 0;
	color: var(--md-sys-color-on-surface-variant);
	padding: 40px 0 32px;
	margin-top: auto;
}

.footer-container {
	max-width: var(--md-max-width, 1200px);
	margin: 0 auto;
	padding: 0 24px;
}

.footer-directory {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 32px;
	padding-bottom: 28px;
}

.col-title {
	color: var(--md-sys-color-on-surface);
	margin: 0 0 12px;
}

.col-links {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.col-links a {
	color: var(--md-sys-color-on-surface-variant);
	text-decoration: none;
	transition: color var(--md-duration-short) var(--md-easing-standard);
}

.col-links a:hover {
	color: var(--md-sys-color-primary);
	text-decoration: underline;
}

.footer-bottom {
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
	gap: 12px;
	padding-top: 20px;
	color: var(--md-sys-color-on-surface-variant);
}

.legal-links {
	display: flex;
	align-items: center;
	gap: 8px;
}

.legal-links a {
	color: var(--md-sys-color-on-surface-variant);
}

.legal-links a:hover {
	color: var(--md-sys-color-primary);
}

.sep {
	color: var(--md-sys-color-outline);
}

@media screen and (max-width: 768px) {
	.footer-directory {
		grid-template-columns: 1fr 1fr;
		gap: 24px;
	}
	.footer-bottom {
		flex-direction: column;
		align-items: flex-start;
	}
}

@media screen and (max-width: 480px) {
	.footer-directory {
		grid-template-columns: 1fr;
	}
}
</style>
