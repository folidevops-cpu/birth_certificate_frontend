<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  localStorage.removeItem('token')
  router.push('/login')
})
</script>

<template>
  <div class="auth-form">
    <h2>Logging out...</h2>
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
  text-align: center;
}
</style>
