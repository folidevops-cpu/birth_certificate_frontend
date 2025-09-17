<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()
const success = ref('')
const error = ref('')

const form = ref({
  certificate_info: {
    title: 'Birth Certificate',
    registration_number: '',
    date_of_issue: '',
    issuing_authority: '',
    registrar_name: ''
  },
  child_info: {
    name: '',
    date_of_birth: '',
    place_of_birth: '',
    sex: 'Male'
  },
  father_info: {
    name: '',
    nationality: '',
    profession: '',
    residence: '',
    date_of_birth: '',
    place_of_birth: ''
  },
  mother_info: {
    name: '',
    nationality: '',
    profession: '',
    residence: '',
    date_of_birth: '',
    place_of_birth: ''
  }
})

const submit = async () => {
  error.value = ''
  success.value = ''
  try {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    await axios.post('/birth-certificate/', form.value, {
      headers: { Authorization: `Bearer ${token}` }
    })
    success.value = 'Birth certificate created successfully!'
    form.value.certificate_info.registration_number = ''
  } catch (e: any) {
    error.value = e.response?.data?.detail || 'Failed to create certificate.'
  }
}
</script>

<template>
  <div class="entry-form">
    <h2>Birth Certificate Entry</h2>
    <form @submit.prevent="submit">
      <fieldset>
        <legend>Certificate Info</legend>
        <input v-model="form.certificate_info.registration_number" placeholder="Registration Number" required />
        <input v-model="form.certificate_info.date_of_issue" type="date" placeholder="Date of Issue" required />
        <input v-model="form.certificate_info.issuing_authority" placeholder="Issuing Authority" required />
        <input v-model="form.certificate_info.registrar_name" placeholder="Registrar Name" required />
      </fieldset>
      <fieldset>
        <legend>Child Info</legend>
        <input v-model="form.child_info.name" placeholder="Child Name" required />
        <input v-model="form.child_info.date_of_birth" type="date" placeholder="Date of Birth" required />
        <input v-model="form.child_info.place_of_birth" placeholder="Place of Birth" required />
        <select v-model="form.child_info.sex">
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </fieldset>
      <fieldset>
        <legend>Father Info</legend>
        <input v-model="form.father_info.name" placeholder="Father Name" required />
        <input v-model="form.father_info.nationality" placeholder="Nationality" required />
        <input v-model="form.father_info.profession" placeholder="Profession" required />
        <input v-model="form.father_info.residence" placeholder="Residence" required />
        <input v-model="form.father_info.date_of_birth" type="date" placeholder="Date of Birth" required />
        <input v-model="form.father_info.place_of_birth" placeholder="Place of Birth" required />
      </fieldset>
      <fieldset>
        <legend>Mother Info</legend>
        <input v-model="form.mother_info.name" placeholder="Mother Name" required />
        <input v-model="form.mother_info.nationality" placeholder="Nationality" required />
        <input v-model="form.mother_info.profession" placeholder="Profession" required />
        <input v-model="form.mother_info.residence" placeholder="Residence" required />
        <input v-model="form.mother_info.date_of_birth" type="date" placeholder="Date of Birth" required />
        <input v-model="form.mother_info.place_of_birth" placeholder="Place of Birth" required />
      </fieldset>
      <button type="submit">Create Certificate</button>
      <p v-if="success" class="success">{{ success }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<style scoped>
.entry-form {
  max-width: 700px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 2rem;
}
form fieldset {
  border: 1px solid #eee;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  padding: 1rem;
}
form legend {
  font-weight: bold;
  color: #42b983;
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
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.7rem 2rem;
  font-size: 1rem;
  cursor: pointer;
}
.success {
  color: #27ae60;
  margin-top: 1rem;
}
.error {
  color: #e74c3c;
  margin-top: 1rem;
}
</style>
