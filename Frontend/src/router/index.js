import App from '@/App.vue'
import HomePage from '@/view/HomePage.vue'
import LoginPage from '@/view/LoginPage.vue'
import RegistrationPage from '@/view/RegistrationPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'home',
      component:HomePage
    },
    {
      path:'/account/login',
      name:'login',
      component:LoginPage
    },
    {
      path:'/account/registration',
      name:'registration',
      component:RegistrationPage
    }
  ],
})

export default router
