import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import Films from '../pages/Films.vue';
import FilmDetail from '../pages/FilmDetail.vue';
import Profile from '../pages/Profile.vue';
import About from '../pages/About.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/films', name: 'Films', component: Films },
    { path: '/films/:id', name: 'FilmDetail', component: FilmDetail, props: true },
    { path: '/profile', name: 'Profile', component: Profile },
    { path: '/about', name: 'About', component: About },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
