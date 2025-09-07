<template>
  <div
      class="min-h-screen bg-cover bg-center"
      :style="{ backgroundImage: `url(${cityImages['Mostar']})` } "
  >
  <header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">

        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-blue-600 text-white font-bold flex items-center justify-center rounded">
            BiH
          </div>
          <span class="text-lg font-semibold text-gray-800">Gradovi BiH</span>
        </router-link>

        <!-- Nav Links -->
        <nav class="flex space-x-8 text-gray-700 font-medium">
          <router-link to="/" class="hover:text-blue-600 transition">Početna</router-link>
          <router-link to="/gradovi" class="hover:text-blue-600 transition">Gradovi</router-link>
          <router-link to="/add-city" class="hover:text-blue-600 transition">Dodaj grad</router-link>
          <router-link to="/kontakt" class="hover:text-blue-600 transition">Kontakt</router-link>
        </nav>

        <!-- User / Login -->
        <div class="flex items-center space-x-4">
          <template v-if="store.user">
            <span class="text-gray-700">Pozdrav, <b>{{ store.user.name }}</b></span>
            <button
                @click="logout"
                class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Odjavite se
            </button>
          </template>
          <router-link
              v-else
              to="/"
              class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Prijavite se
          </router-link>
        </div>
      </div>
    </header>

    <div class="container mx-auto px-6 py-12">
      <!-- Search Section -->
      <div class="max-w-3xl mx-auto mb-12">
        <div class="search-card glass-effect rounded-3xl shadow-lg p-8 border border-white/30 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-300/20 to-cyan-400/20 rounded-full blur-3xl"></div>
          <div class="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-200/20 to-indigo-300/20 rounded-full blur-2xl"></div>

          <div class="relative z-10">
            <div class="text-center mb-8">
              <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl mb-4 floating-animation">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <h2 class="text-3xl font-bold gradient-text mb-2">Pretražite gradove BiH</h2>
              <p class="text-gray-600 font-medium">Otkrijte ljepotu bosanskohercegovačkih gradova</p>
            </div>

            <div class="relative group">
              <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Unesite ime grada..."
                  class="search-input w-full px-6 py-4 pl-14 bg-white/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-2xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100/50 transition-all duration-300 text-lg font-medium shadow"
              >
              <div class="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add City Button -->
      <div class="text-center mb-12">
        <router-link
            to="/add-city"
            class="add-city-btn inline-flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
        >
          <div class="w-6 h-6 group-hover:rotate-90 transition-transform duration-300">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
          <span>Dodaj novi grad</span>
          <div class="w-2 h-2 bg-white/30 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
        </router-link>
      </div>

      <!-- City Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div
            v-for="city in filteredCities"
            :key="city.id"
            @click="goToCity(city.id)"
            class="city-card glass-effect rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 relative border border-white/30"
        >
          <div class="relative">
            <div class="w-full h-48 overflow-hidden relative">
              <img
                  :src="city.image || `https://picsum.photos/400/300?random=${city.id}`"
                  :alt="city.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  @error="handleImageError"
              >
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70 transition-opacity duration-300"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="text-xl font-bold text-white drop-shadow-lg">{{ city.name }}</h3>
              </div>
              <div class="absolute inset-0 shimmer opacity-15"></div>
            </div>
          </div>

          <div class="p-6">
            <div class="space-y-3">
              <div class="flex items-center space-x-3 text-gray-600 transition-colors">
                <div class="w-5 h-5 text-blue-500">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <span class="font-medium">{{ city.population }}</span>
              </div>

              <div class="flex items-center space-x-3 text-gray-600 transition-colors">
                <div class="w-5 h-5 text-blue-400">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                  </svg>
                </div>
                <span class="font-medium">{{ city.climate }}</span>
              </div>
            </div>

            <!-- Delete Button -->
            <button
                @click.stop="deleteCity(city.id)"
                class="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Obriši grad
            </button>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="filteredCities.length === 0" class="text-center py-16">
        <div class="max-w-md mx-auto">
          <div class="w-24 h-24 bg-gradient-to-br from-blue-100 to-cyan-200 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-md">
            <div class="w-12 h-12 text-gray-400">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
          <h3 class="text-2xl font-bold text-gray-700 mb-2">Nema rezultata</h3>
          <p class="text-gray-600 text-lg mb-1">Nema rezultata za "<span class="font-semibold text-blue-600">{{ searchQuery }}</span>"</p>
          <p class="text-gray-500">Pokušajte s drugim pojmom pretrage</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '@/store.js'
import sarajevoImg from '@/assets/sarajevo.jpg'
import banjaLukaImg from '@/assets/banjaluka.webp'
import tuzlaImg from '@/assets/tuzla.jpg'
import zenicaImg from '@/assets/zenica.jpg'
import mostarImg from '@/assets/mostar.jpg'

export default {
  name: 'HomePage',
  data() {
    return {
      searchQuery: '',
      store,
      cityImages: {
        'Sarajevo': sarajevoImg,
        'Banja Luka': banjaLukaImg,
        'Tuzla': tuzlaImg,
        'Zenica': zenicaImg,
        'Mostar': mostarImg
      }
    }
  },
  computed: {
    filteredCities() {
      return this.store.cities.filter(city =>
          city.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
  },
  methods: {
    logout() {
      this.store.user = null
      this.$router.push('/')
    },
    goToCity(cityId) {
      this.$router.push(`/city/${cityId}`)
    },
    handleImageError(event) {
      // Ako slika ne postoji, zamijeni s odgovarajućom lokalnom ili fallback
      const cityName = event.target.alt
      if (this.cityImages[cityName]) {
        event.target.src = this.cityImages[cityName]
      } else {
        // fallback random image ako nije definisana
        event.target.src = `https://picsum.photos/400/300?random=${Math.floor(Math.random() * 1000)}`
      }
    },
    deleteCity(cityId) {
      this.store.cities = this.store.cities.filter(c => c.id !== cityId)
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

.glass-effect {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.floating-animation { animation: float 3s ease-in-out infinite; }
@keyframes float { 0%,100%{transform:translateY(0px);}50%{transform:translateY(-5px);} }
.shimmer { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent); background-size: 200% 100%; animation: shimmer 2.5s infinite; }
@keyframes shimmer { 0% {background-position: -200% 0;} 100% {background-position: 200% 0;} }

.gradient-text { background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

.search-input:focus { transform: scale(1.02); }
.add-city-btn:hover { background: linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%); }
.city-card:hover { background: rgba(255, 255, 255, 0.97); }
.search-card { background: rgba(255, 255, 255, 0.95); }

</style>

