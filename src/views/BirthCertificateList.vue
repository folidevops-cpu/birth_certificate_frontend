<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

const page = ref(1)
const limit = ref(10)
const total = ref(0)
const certificates = ref<any[]>([])
const error = ref('')

const fetchCertificates = async () => {
  error.value = ''
  try {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    const response = await axios.get(`/birth-certificates/?page=${page.value}&limit=${limit.value}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    certificates.value = response.data.data
    total.value = response.data.total
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Failed to fetch certificates.'
  }
}

onMounted(fetchCertificates)

const nextPage = () => {
  if (page.value * limit.value < total.value) {
    page.value++
    fetchCertificates()
  }
}
const prevPage = () => {
  if (page.value > 1) {
    page.value--
    fetchCertificates()
  }
}
</script>

<template>
  <div class="list-view">
    <h2>Birth Certificate List</h2>
    <div v-if="error" class="error">{{ error }}</div>
    <table v-if="certificates.length">
      <thead>
        <tr>
          <th>Registration Number</th>
          <th>Child Name</th>
          <th>Date of Issue</th>
          <th>Registrar</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cert in certificates" :key="cert.certificate_info.registration_number">
          <td>{{ cert.certificate_info.registration_number }}</td>
          <td>{{ cert.child_info?.name }}</td>
          <td>{{ cert.certificate_info.date_of_issue }}</td>
          <td>{{ cert.certificate_info.registrar_name }}</td>
        </tr>
      </tbody>
    </table>
    <div v-if="certificates.length" class="pagination">
      <button @click="prevPage" :disabled="page === 1">Previous</button>
      <span>Page {{ page }} of {{ Math.ceil(total / limit) }}</span>
      <button @click="nextPage" :disabled="page * limit >= total">Next</button>
    </div>
  </div>
</template>

<style scoped>
.list-view {
  max-width: 800px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 2rem;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;
}
th, td {
  border: 1px solid #eee;
  padding: 0.7rem;
  text-align: left;
}
th {
  background: #f8f8f8;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}
button {
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;
}
button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
.error {
  color: #e74c3c;
  margin-top: 1rem;
}
</style>
