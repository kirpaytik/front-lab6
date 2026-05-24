<script setup>
import { ref, onMounted, watch } from "vue";
import Popup from "./Popup.vue";

const tasks = ref([]);

const newTask = ref("");

const popupVisible = ref(false);

const selectedTask = ref(null);

onMounted(() => {
    const saved = localStorage.getItem("tasks");

    if (saved) {
        tasks.value = JSON.parse(saved);
    }
});

watch(tasks, () => {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks.value)
    );
}, { deep: true });

async function addTask() {

    if (!newTask.value.trim()) {
        return;
    }

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: 1,
                title: newTask.value,
                completed: false
            })
        }
    );

    const data = await response.json();

    tasks.value.push({
        id: data.id,
        title: newTask.value,
        completed: false
    });

    newTask.value = "";
}

async function toggleTask(task) {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${task.id}`,
        {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                completed: !task.completed
            })
        }
    );

    if (response.ok) {
        task.completed = !task.completed;
    }
}

function openDeletePopup(task) {
    selectedTask.value = task;

    popupVisible.value = true;
}

function closePopup() {
    popupVisible.value = false;
}

async function deleteTask() {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${selectedTask.value.id}`,
        { method: "DELETE" });

    if (response.ok) {
        tasks.value = tasks.value.filter(
            task => task.id !== selectedTask.value.id
        );

        closePopup();
    }
}
</script>

<template>

    <div class="todo">

        <h1>Todo List</h1>

        <div class="input-block">

            <input v-model="newTask"
                type="text"
                placeholder="Task name">

            <button @click="addTask">
                Add
            </button>
        </div>

        <div v-for="task in tasks"
            :key="task.id"
            class="task">

            <span class="check"
                @click="toggleTask(task)">
                {{ task.completed ? "☑" : "☐" }}
            </span>

            <span class="title"
                :class="{ completed: task.completed }">
                {{ task.title }}
            </span>

            <span class="delete"
                @click="openDeletePopup(task)">
                🗑
            </span>

        </div>

        <Popup :show="popupVisible"
            @close="closePopup">

            <h2>Delete?</h2>
            <p>Please ensure and then confirm!</p>

            <div class="popup-buttons">

                <button @click="closePopup">
                    No, cancel!
                </button>

                <button class="delete-button"
                    @click="deleteTask">
                    Yes, delete it!
                </button>
            </div>
        </Popup>
    </div>
</template>

<style scoped>
.todo {
    width: 500px;
    margin: 40px auto;
    font-family: Arial, sans-serif;
}

.input-block {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

input {
    flex: 1;
    padding: 10px;
}

button {
    padding: 10px 15px;
    cursor: pointer;
}

.task {
    display: flex;

    align-items: center;

    gap: 10px;

    padding: 10px 0;

    border-bottom: 1px solid #ccc;
}

.check {
    cursor: pointer;
    font-size: 20px;
}

.delete {
    margin-left: auto;
    cursor: pointer;
}

.completed {
    text-decoration: line-through;
    color: gray;
}

.popup-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
}

.delete-button {
    background: #4da6ff;
    border: none;
    color: white;
}
</style>
