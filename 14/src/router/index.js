import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import AddTask from "../pages/AddTask.vue";
import TaskPage from "../pages/TaskPage.vue";
import About from "../pages/About.vue";

const routes = [
    {
        path: "/",
        component: Home
    },

    {
        path: "/add",
        component: AddTask
    },

    {
        path: "/task/:id",
        component: TaskPage
    },

    {
        path: "/task/:id/delete",
        component: TaskPage
    },

    {
        path: "/task/:id/complete",
        component: TaskPage
    },

    {
        path: "/about",
        component: About
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
