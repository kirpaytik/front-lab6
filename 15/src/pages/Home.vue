<script setup>
import { useTasksStore } from "../stores/tasks";

const store = useTasksStore();
</script>

<template>

    <div class="container">

        <h1>Todo List</h1>

        <p>
            <router-link to="/add">Add task</router-link>
        </p>

        <p>
            <router-link to="/about">About</router-link>
        </p>

        <div v-for="task in store.tasks"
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
