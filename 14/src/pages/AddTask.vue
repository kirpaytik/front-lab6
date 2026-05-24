<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const title = ref("");

function addTask() {
    if (!title.value.trim()) {
        return;
    }

    const saved = localStorage.getItem("tasks");
    const tasks = saved ? JSON.parse(saved) : [];

    const newTask = {
        id: tasks.length + 1,
        title: title.value,
        completed: false
    };

    tasks.push(newTask);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    router.push("/");
}
</script>

<template>

    <div class="container">

        <h1>Add task</h1>

        <input v-model="title"
            type="text"
            placeholder="Task title">

        <button @click="addTask">
            Add
        </button>
    </div>
</template>
