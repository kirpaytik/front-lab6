<script setup>
defineProps({
    show: Boolean
});
const emit = defineEmits(["close"]);
</script>

<template>

    <Teleport to="body">

        <div v-if="show" class="overlay">

            <div class="popup">

                <slot></slot>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.overlay {
    position: fixed;

    top: 0;

    left: 0;

    width: 100%;

    height: 100%;

    background: rgba(0, 0, 0, 0.5);

    display: flex;

    justify-content: center;

    align-items: center;
}

.popup {
    background: white;

    padding: 20px;

    border-radius: 10px;

    width: 300px;
}
</style>
