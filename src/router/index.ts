import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/auth/Login.vue'
import Register from '../views/auth/Register.vue'
import Logout from '../views/auth/Logout.vue'
import Profile from '../views/auth/Profile.vue'
// ...other imports

import ForgotPassword from '../views/auth/ForgotPassword.vue'
import ResetPassword from '../views/auth/ResetPassword.vue'
import BirthCertificateEntry from '../views/BirthCertificateEntry.vue'
import BirthCertificateSearch from '../views/BirthCertificateSearch.vue'
import BirthCertificateList from '../views/BirthCertificateList.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/logout', component: Logout },
  { path: '/profile', component: Profile },
  { path: '/forgot-password', component: ForgotPassword },
  { path: '/reset-password', component: ResetPassword },
  { path: '/certificate-entry', component: BirthCertificateEntry },
  { path: '/certificate-search', component: BirthCertificateSearch },
  { path: '/certificate-list', component: BirthCertificateList },
  // ...other routes
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if (to.path !== '/login' && to.path !== '/register' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
