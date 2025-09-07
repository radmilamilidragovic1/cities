import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '@/components/LoginPage.vue'
import HomePage from '@/components/HomePage.vue'
import AddCityPage from '@/components/AddCityPage.vue'
import CityDetailPage from '@/components/CityDetailPage.vue'

const routes = [
    {
        path: '/',
        name: 'Login',
        component: LoginPage
    },
    {
        path: '/home',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/add-city',
        name: 'AddCity',
        component: AddCityPage
    },
    {
        path: '/city/:id',
        name: 'CityDetail',
        component: CityDetailPage,
        props: true
    }
]

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes
})

// Navigation guard - provjeri da li je korisnik prijavljen
router.beforeEach((to, from, next) => {
    const { store } = require('@/store.js')

    // Stranice koje zahtijevaju prijavu
    const requiresAuth = ['Home', 'AddCity', 'CityDetail']

    if (requiresAuth.includes(to.name) && !store.user) {
        // Preusmjeri na login ako korisnik nije prijavljen
        next({ name: 'Login' })
    } else if (to.name === 'Login' && store.user) {
        // Preusmjeri na home ako je korisnik već prijavljen
        next({ name: 'Home' })
    } else {
        next()
    }
})

export default router