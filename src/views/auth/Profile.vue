<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const user = ref<{ username: string; role: string } | null>(null)
const error = ref('')
const router = useRouter()

onMounted(async () => {
  try {
    const token = localStorage.getItem('token')
    if (!token) {
      error.value = 'Not logged in.'
      return
    }
    // Fetch user info from backend (token contains username/role)
    const response = await axios.get('/api/profile', {
      headers: { Authorization: `Bearer ${token}` }
    })
    user.value = response.data
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Failed to fetch profile.'
  }
})
</script>

<template>
  <div class="profile-container">
    <header class="profile-header">
      <h2>User Profile</h2>
      <button class="logout-btn" @click="router.push('/logout')">Logout</button>
    </header>
    <nav class="profile-nav">
      <button @click="router.push('/certificate-entry')">New Certificate</button>
      <button @click="router.push('/certificate-search')">Search Certificate</button>
      <button @click="router.push('/certificate-list')">List Certificates</button>
    </nav>
    <div class="auth-form">
      <div v-if="user">
        <p><strong>Username:</strong> {{ user.username }}</p>
        <p><strong>Role:</strong> {{ user.role }}</p>
      </div>
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<style scoped>
.profile-nav {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 1.5rem 0;
}
.profile-nav button {
  background: #3498db;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.profile-nav button:hover {
  background: #217dbb;
}
.profile-container {
  max-width: 500px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem 1rem 2rem;
  border-bottom: 1px solid #eee;
}
.logout-btn {
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.logout-btn:hover {
  background: #c0392b;
}
.auth-form {
  padding: 2rem;
}
.error {
  color: red;
  margin-top: 1rem;
}
</style>
