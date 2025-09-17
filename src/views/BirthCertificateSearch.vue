<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const registrationNumber = ref('')
const result = ref<any>(null)
const error = ref('')

const search = async () => {
  error.value = ''
  result.value = null
  try {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    const response = await axios.get(`/birth-certificate/${registrationNumber.value}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    result.value = response.data
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Certificate not found.'
  }
}
</script>

<template>
  <div class="search-form">
    <h2>Search Birth Certificate</h2>
    <form @submit.prevent="search">
      <input v-model="registrationNumber" placeholder="Registration Number" required />
      <button type="submit">Search</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
    <div v-if="result" class="result-card">
      <h3>Certificate Details</h3>
      <div class="section">
        <h4>Certificate Info</h4>
        <p><strong>Title:</strong> {{ result.certificate_info?.title }}</p>
        <p><strong>Registration Number:</strong> {{ result.certificate_info?.registration_number }}</p>
        <p><strong>Date of Issue:</strong> {{ result.certificate_info?.date_of_issue }}</p>
        <p><strong>Issuing Authority:</strong> {{ result.certificate_info?.issuing_authority }}</p>
        <p><strong>Registrar Name:</strong> {{ result.certificate_info?.registrar_name }}</p>
      </div>
      <div class="section">
        <h4>Child Info</h4>
        <p><strong>Name:</strong> {{ result.child_info?.name }}</p>
        <p><strong>Date of Birth:</strong> {{ result.child_info?.date_of_birth }}</p>
        <p><strong>Place of Birth:</strong> {{ result.child_info?.place_of_birth }}</p>
        <p><strong>Sex:</strong> {{ result.child_info?.sex }}</p>
      </div>
      <div class="section">
        <h4>Father Info</h4>
        <p><strong>Name:</strong> {{ result.father_info?.name }}</p>
        <p><strong>Nationality:</strong> {{ result.father_info?.nationality }}</p>
        <p><strong>Profession:</strong> {{ result.father_info?.profession }}</p>
        <p><strong>Residence:</strong> {{ result.father_info?.residence }}</p>
        <p><strong>Date of Birth:</strong> {{ result.father_info?.date_of_birth }}</p>
        <p><strong>Place of Birth:</strong> {{ result.father_info?.place_of_birth }}</p>
      </div>
      <div class="section">
        <h4>Mother Info</h4>
        <p><strong>Name:</strong> {{ result.mother_info?.name }}</p>
        <p><strong>Nationality:</strong> {{ result.mother_info?.nationality }}</p>
        <p><strong>Profession:</strong> {{ result.mother_info?.profession }}</p>
        <p><strong>Residence:</strong> {{ result.mother_info?.residence }}</p>
        <p><strong>Date of Birth:</strong> {{ result.mother_info?.date_of_birth }}</p>
        <p><strong>Place of Birth:</strong> {{ result.mother_info?.place_of_birth }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-form {
  max-width: 500px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 2rem;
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
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.7rem 2rem;
  font-size: 1rem;
  cursor: pointer;
}
.result-card {
  background: #f8f8f8;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
  padding: 2rem;
  margin-top: 2rem;
}
.result-card h3 {
  margin-bottom: 1.2rem;
  color: #42b983;
}
.section {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e0e0e0;
}
.section:last-child {
  border-bottom: none;
}
.section h4 {
  margin-bottom: 0.7rem;
  color: #3498db;
}
.section p {
  margin: 0.2rem 0;
  font-size: 1rem;
}
.error {
  color: #e74c3c;
  margin-top: 1rem;
}
</style>
