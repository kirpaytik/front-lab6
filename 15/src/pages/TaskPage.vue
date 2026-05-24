<script setup>
import { useRoute } from "vue-router";

import { useTasksStore } from "../stores/tasks";

const route = useRoute();
const store = useTasksStore();
const id = Number(route.params.id);

const task = store.tasks.find(
    task => task.id === id
);

let message = "";

if (route.path.includes("/delete")) {
    store.deleteTask(id);
    message = "Task deleted";
}

else if (route.path.includes("/complete")) {
    store.toggleTask(id);
    message = "Task status has been changed";
}
</script>

<template>

    <div class="container">

        <div v-if="route.path.includes('/delete')">

            <h1>{{ message }}</h1>
        </div>

        <div v-else-if="route.path.includes('/complete')">

            <h1>{{ message }}</h1>
        </div>

        <div v-else>

            <h1>Task</h1>

            <p>ID: {{ task.id }}</p>

            <p>Title: {{ task.title }}</p>

            <p>Completed: {{ task.completed }}</p>
        </div>
    </div>
</template>
