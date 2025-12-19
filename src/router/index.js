import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Films from "../pages/Films.vue";
import FilmDetail from "../pages/FilmDetail.vue";
import About from "../pages/About.vue";
import Profile from "../pages/Profile.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home
    },
    {
        path: "/films",
        name: "Films",
        component: Films
    },
    {
        path: "/films/:id",
        name: "FilmDetail",
        component: FilmDetail,
        props: true
    },
    {
        path: "/about",
        name: "About",
        component: About
    },
    {
        path: "/profile",
        name: "Profile",
        component: Profile
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
