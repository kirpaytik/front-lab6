<script setup>
import { ref, onMounted } from "vue";

const tasks = ref([]);

onMounted(() => {
    const saved = localStorage.getItem("tasks");

    if (saved) {
        tasks.value = JSON.parse(saved);
    }
});
</script>

<template>

    <div class="container">

        <h1>Todo List</h1>

        <p>
            <router-link to="/add">
                Add task
            </router-link>
        </p>

        <p>
            <router-link to="/about">
                About
            </router-link>
        </p>

        <div v-for="task in tasks"
            :key="task.id"
            class="task">

            <span :class="{ completed: task.completed }">

                {{ task.title }}

            </span>

            <router-link :to="`/task/${task.id}`">
                Open
            </router-link>

            <router-link :to="`/task/${task.id}/complete`">
                Complete
            </router-link>

            <router-link :to="`/task/${task.id}/delete`">
                Delete
            </router-link>
        </div>
    </div>
</template>
