import { defineStore } from "pinia";

export const useTasksStore = defineStore("tasks", {
    state: () => ({
        tasks: JSON.parse(
            localStorage.getItem("tasks") || "[]"
        )
    }),

    actions: {
        saveTasks() {
            localStorage.setItem(
                "tasks",
                JSON.stringify(this.tasks)
            );
        },

        addTask(title) {
            const newTask = {
                id: this.tasks.length + 1,
                title,
                completed: false
            };

            this.tasks.push(newTask);
            this.saveTasks();
        },

        deleteTask(id) {
            this.tasks = this.tasks.filter(
                task => task.id !== id
            );

            this.saveTasks();
        },

        toggleTask(id) {
            const task = this.tasks.find(
                task => task.id === id
            );

            if (task) {
                task.completed = !task.completed;
            }

            this.saveTasks();
        }
    }
});
