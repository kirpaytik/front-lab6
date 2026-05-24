<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

import { useTasksStore } from "../stores/tasks";

const router = useRouter();
const store = useTasksStore();
const title = ref("");

function addTask() {
    if (!title.value.trim()) {
        return;
    }

    store.addTask(title.value);
    router.push("/");
}
</script>

<template>

    <div class="container">

        <h1>Add task</h1>

        <input v-model="title"
            type="text"
            placeholder="Task title">

        <button @click="addTask">Add</button>
    </div>
</template>
