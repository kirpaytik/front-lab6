<script setup>
import { useRoute } from "vue-router";

const route = useRoute();
const id = Number(route.params.id);
const saved = localStorage.getItem("tasks");
const tasks = saved ? JSON.parse(saved) : [];
const task = tasks.find(task => task.id === id);
let message = "";

if (route.path.includes("/delete")) {
    const index = tasks.findIndex(
        task => task.id === id
    );

    if (index !== -1) {
        tasks.splice(index, 1);

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    }

    message = "Task deleted";
}

else if (route.path.includes("/complete")) {

    if (task) {
        task.completed = !task.completed;
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    }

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

            <h1>
                Task
            </h1>

            <p>
                ID: {{ task.id }}
            </p>

            <p>
                Title: {{ task.title }}
            </p>

            <p>Completed: {{ task.completed }}</p>
        </div>
    </div>
</template>
