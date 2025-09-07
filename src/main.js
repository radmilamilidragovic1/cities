import { createApp } from 'vue'
import App from './App.vue'
import 'leaflet/dist/leaflet.css';
import router from "./index.js"
import { store } from './store.js'
import './assets/tailwind.css'

// Kreiranje Vue aplikacije
const app = createApp(App)

// Dodavanje globalnih svojstava
app.config.globalProperties.$store = store

// Globalne komponente (ako ih trebaš)
// app.component('GlobalComponent', GlobalComponent)

// Globalni mixins (ako ih trebaš)
app.mixin({
    methods: {
        // Globalne helper metode
        formatNumber(num) {
            return new Intl.NumberFormat('hr-HR').format(num)
        },

        formatDate(date) {
            return new Intl.DateTimeFormat('hr-HR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }).format(new Date(date))
        },

        // Provjeri da li je korisnik prijavljen
        isAuthenticated() {
            return !!this.$store.user
        },

        // Preusmjeri na login ako nije prijavljen
        requireAuth() {
            if (!this.isAuthenticated()) {
                this.$router.push('/')
                return false
            }
            return true
        }
    }
})

// Error handler
app.config.errorHandler = (err, vm, info) => {
    console.error('Vue Error:', err)
    console.error('Component:', vm)
    console.error('Info:', info)

    // Ovdje možeš dodati error reporting servis
    // npr. Sentry, LogRocket, itd.
}

// Performance monitoring
app.config.performance = true

// Koristi router
app.use(router)

// Mount aplikaciju
app.mount('#app')

// Service Worker registracija (za PWA)
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration)
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError)
            })
    })
}

// Globalni event listeneri
window.addEventListener('beforeunload', () => {
    // Spremi podatke prije zatvaranja
    store.save()
})

// Online/offline status
window.addEventListener('online', () => {
    console.log('Aplikacija je online')
    // Možeš dodati notifikaciju korisniku
})

window.addEventListener('offline', () => {
    console.log('Aplikacija je offline')
    // Možeš dodati notifikaciju korisniku
})

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K za tražilicu
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        // Focus na search input ako postoji
        const searchInput = document.querySelector('input[type="text"]')
        if (searchInput) {
            searchInput.focus()
        }
    }

    // ESC za zatvaranje modala ili povratak
    if (e.key === 'Escape') {
        // Implementiraj logiku za ESC
        console.log('ESC pressed')
    }
})

// Console log za development
if (process.env.NODE_ENV === 'development') {
    console.log('🇧🇦 Gradovi BiH - Vue.js aplikacija pokrenuta!')
    console.log('Store:', store)
    console.log('Router:', router)
}