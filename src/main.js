import { createApp } from 'vue';
import App from './components/App.vue';
import Main from './App.vue';
import Article from './components/Article.vue';
import About from './components/About.vue';
import ArticleList from '@/components/ArticleList.vue';
import Gallery from '@/components/Gallery.vue';
import Announcement from '@/components/Announcement.vue';
import Projects from '@/components/Projects.vue';
import Mobile from '@/components/Mobile.vue';
import { createRouter, createWebHistory } from 'vue-router';
import { initMaterialTheme } from '@/utils/theme';
import { initMaterialRipple } from '@/utils/ripple';

initMaterialTheme();
initMaterialRipple();

const app = createApp(Main);

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: App },
    { path: '/article/:articleId', component: Article },
    { path: '/archive', component: ArticleList },
    { path: '/projects', component: Projects },
    { path: '/gallery', component: Gallery },
    { path: '/about', component: About },
    { path: '/announcement', component: Announcement },
    { path: '/mobile', component: Mobile },
  ],
});

app.use(router);
app.mount('#app');
