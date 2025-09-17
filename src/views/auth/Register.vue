<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const role = ref('hospital')
const error = ref('')
const router = useRouter()

const register = async () => {
  error.value = ''
  try {
    await axios.post('/api/users/', {
      username: username.value,
      password: password.value,
      role: role.value
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    router.push('/login')
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Registration failed'
  }
}
</script>

<template>
  <div class="auth-form">
    <h2>Register</h2>
    <form @submit.prevent="register">
      <input v-model="username" type="text" placeholder="Username" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <select v-model="role">
        <option value="hospital">Hospital</option>
        <option value="registry_office">Registry Office</option>
        <option value="police">Police</option>
      </select>
      <button type="submit">Register</button>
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
input, select {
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
