<script setup>
import { ref, computed } from "vue";

const email = ref("");
const password = ref("");
const agreed = ref(false);

const emailValid = computed(() => {
    if (email.value === "") {
        return null;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
});

const passwordChecks = computed(() => ({
    length: password.value.length >= 8,
    number: /\d/.test(password.value),
    lower: /[a-z]/.test(password.value),
    upper: /[A-Z]/.test(password.value),
    special: /[!@#$%^&*]/.test(password.value)
}));

const passwordValid = computed(() => {
    if (password.value === "") {
        return null;
    }

    return Object.values(passwordChecks.value).every(value => value);
});

const formValid = computed(() => {
    return emailValid.value &&
        passwordValid.value &&
        agreed.value;
});
</script>

<template>

    <div class="container">

        <h1>Registration</h1>

        <div class="field">

            <input v-model="email"
                type="email"
                placeholder="Email"
                :class="{
                    valid: emailValid === true,
                    invalid: emailValid === false}">
        </div>

        <div class="field">

            <input v-model="password"
                type="password"
                placeholder="Password"
                :class="{
                    valid: passwordValid === true,
                    invalid: passwordValid === false}">

        </div>

        <ul class="rules">

            <li :class="{ ok: passwordChecks.length, bad: !passwordChecks.length }">
                Length at least 8
            </li>

            <li :class="{ ok: passwordChecks.number, bad: !passwordChecks.number }">
                Numbers
            </li>

            <li :class="{ ok: passwordChecks.lower, bad: !passwordChecks.lower }">
                Lowercase letters
            </li>

            <li :class="{ ok: passwordChecks.upper, bad: !passwordChecks.upper }">
                Uppercase letters
            </li>

            <li :class="{ ok: passwordChecks.special, bad: !passwordChecks.special }">
                Special symbols
            </li>
        </ul>

        <label class="checkbox">

            <input v-model="agreed"
                type="checkbox">

            I agree with license agreement

        </label>

        <button :disabled="!formValid">Register</button>
    </div>
</template>

<style scoped>
.container {
    width: 400px;

    margin: 50px auto;

    background: white;

    padding: 30px;

    border-radius: 10px;
}

.field {
    margin-bottom: 15px;
}

input[type="email"],
input[type="password"] {
    width: 100%;

    padding: 10px;

    border: 2px solid #ccc;

    border-radius: 5px;

    box-sizing: border-box;
}

.valid {
    border-color: green;
}

.invalid {
    border-color: red;
}

.rules {
    padding-left: 20px;

    margin-bottom: 20px;
}

.ok {
    color: green;
}

.bad {
    color: red;
}

.checkbox {
    display: flex;

    align-items: center;

    gap: 10px;

    margin-bottom: 20px;
}

button {
    width: 100%;

    padding: 10px;

    border: none;

    border-radius: 5px;

    background: #4da6ff;

    color: white;

    cursor: pointer;
}

button:disabled {
    background: gray;
    cursor: not-allowed;
}
</style>
