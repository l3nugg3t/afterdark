import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Film from '../pages/Films.vue'
import Films from '../pages/Films.vue'
import About from '../pages/About.vue'
import Profile from '../pages/Profile.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/films', name: 'Films', component: Films },
    { path: '/film/:id', name: 'Film', component: Films },
    { path: '/about', name: 'About', component: About },
    { path: '/profile', name: 'Profile', component: Profile }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
