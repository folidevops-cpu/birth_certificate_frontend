<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const error = ref('')
const rememberMe = ref(false)
const router = useRouter()

const login = async () => {
  error.value = ''
  try {
    const response = await axios.post('/token', new URLSearchParams({
      username: username.value,
      password: password.value
    }))
    if (rememberMe.value) {
      localStorage.setItem('token', response.data.access_token)
    } else {
      sessionStorage.setItem('token', response.data.access_token)
    }
  router.push('/profile')
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Login failed'
  }
}
</script>

<template>
  <div class="auth-form">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <input v-model="username" type="text" placeholder="Username" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <label style="display:flex;align-items:center;margin-bottom:1rem;">
        <input v-model="rememberMe" type="checkbox" style="margin-right:8px;" /> Remember me
      </label>
      <button type="submit">Login</button>
      <div style="display:flex;justify-content:space-between;margin-top:1rem;">
        <a href="#" @click.prevent="router.push('/forgot-password')">Forgot password?</a>
        <a href="#" @click.prevent="router.push('/reset-password')">Reset password</a>
      </div>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<style scoped>
.auth-form {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fff;
}
input {
  display: block;
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  width: 100%;
  padding: 0.7rem;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
}
.error {
  color: red;
  margin-top: 1rem;
}
</style>
