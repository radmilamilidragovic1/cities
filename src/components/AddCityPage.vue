<template>
  <div class="min-h-screen bg-blue-50 relative overflow-hidden">
    <!-- Subtle background shapes -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-32 -right-32 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse" style="animation-delay: 2s;"></div>
    </div>

    <div class="relative z-10 min-h-screen p-6 flex items-center justify-center">
      <div class="max-w-3xl w-full mx-auto">
        <div class="bg-white rounded-3xl shadow-xl p-10 border border-blue-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.01] relative overflow-hidden">

          <!-- Header -->
          <div class="flex items-center justify-between mb-12 relative z-10">
            <div class="flex items-center space-x-4">
              <div class="bg-blue-500 p-4 rounded-2xl shadow">
                <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                </svg>
              </div>
              <div>
                <h1 class="text-4xl font-black text-blue-900 tracking-tight">
                  Dodaj novi grad
                </h1>
                <p class="text-blue-700 font-medium mt-1">Proširite kolekciju gradova Bosne i Hercegovine</p>
              </div>
            </div>
            <button
                @click="goBack"
                class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-300 shadow border border-blue-200"
            >
              ← Nazad
            </button>
          </div>

          <form @submit.prevent="addCity" class="space-y-6">

            <!-- City Name -->
            <div class="group">
              <label class="block text-lg font-bold text-blue-900 mb-2">Ime grada *</label>
              <input
                  v-model="newCity.name"
                  type="text"
                  required
                  placeholder="Unesite ime grada..."
                  class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300 transition-all"
              >
            </div>

            <!-- Population -->
            <div class="group">
              <label class="block text-lg font-bold text-blue-900 mb-2">Broj stanovnika *</label>
              <input
                  v-model="newCity.population"
                  type="text"
                  required
                  placeholder="npr. 350,000"
                  class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300 transition-all"
              >
            </div>

            <!-- Climate -->
            <div class="group">
              <label class="block text-lg font-bold text-blue-900 mb-2">Klima</label>
              <select
                  v-model="newCity.climate"
                  class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium cursor-pointer"
              >
                <option value="">Odaberite tip klime...</option>
                <option>Kontinentalna klima</option>
                <option>Mediteranska klima</option>
                <option>Planinska klima</option>
                <option>Umjereno kontinentalna klima</option>
              </select>
            </div>

            <!-- Emoji Icon -->
            <div class="group">
              <label class="block text-lg font-bold text-blue-900 mb-2">Emoji ikona</label>
              <input
                  v-model="newCity.image"
                  type="text"
                  placeholder="🏛️ Odaberite emoji..."
                  class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300 transition-all"
              >
            </div>

            <!-- Official Website -->
            <div class="group">
              <label class="block text-lg font-bold text-blue-900 mb-2">Oficijalna stranica</label>
              <input
                  v-model="newCity.website"
                  type="url"
                  placeholder="https://www.grad.ba"
                  class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300 transition-all"
              >
              <p class="text-sm text-blue-600 mt-1">Unesite punu URL adresu (počinje sa https://)</p>
            </div>

            <!-- Coordinates -->
            <div class="grid md:grid-cols-2 gap-4">
              <div class="group">
                <label class="block text-sm font-bold text-blue-900 mb-1">Geografska širina *</label>
                <input
                    v-model="newCity.latitude"
                    type="number"
                    step="0.0001"
                    required
                    placeholder="43.8563"
                    class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300"
                >
              </div>
              <div class="group">
                <label class="block text-sm font-bold text-blue-900 mb-1">Geografska dužina *</label>
                <input
                    v-model="newCity.longitude"
                    type="number"
                    step="0.0001"
                    required
                    placeholder="18.4131"
                    class="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-300 text-lg font-medium placeholder-blue-300"
                >
              </div>
            </div>

            <!-- Submit Button -->
            <div>
              <button
                  type="submit"
                  class="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow"
              >
                Dodaj grad u kolekciju
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '@/store.js'

export default {
  name: 'AddCityPage',
  data() {
    return {
      store,
      newCity: {
        name: '',
        population: '',
        climate: '',
        image: '',
        website: '',
        restaurants: '',
        landmarks: '',
        latitude: '',
        longitude: ''
      }
    }
  },
  methods: {
    addCity() {
      if (!this.newCity.name || !this.newCity.population) {
        alert('Molimo unesite ime grada i broj stanovnika!')
        return
      }

      if (!this.newCity.latitude || !this.newCity.longitude) {
        alert('Molimo unesite koordinate grada za vremensku prognozu i mapu!')
        return
      }

      const city = {
        id: Date.now(),
        name: this.newCity.name,
        population: this.newCity.population,
        climate: this.newCity.climate || 'Kontinentalna klima',
        image: this.newCity.image || '🏛️',
        website: this.newCity.website || '',
        restaurants: this.newCity.restaurants ? this.newCity.restaurants.split(',').map(r => r.trim()) : [],
        landmarks: this.newCity.landmarks ? this.newCity.landmarks.split(',').map(l => l.trim()) : [],
        latitude: parseFloat(this.newCity.latitude),
        longitude: parseFloat(this.newCity.longitude)
      }

      this.store.cities.push(city)

      this.newCity = {
        name: '',
        population: '',
        climate: '',
        image: '',
        website: '',
        restaurants: '',
        landmarks: '',
        latitude: '',
        longitude: ''
      }

      alert(`Grad ${city.name} je uspješno dodan!`)
      this.$router.push('/home')
    },
    goBack() {
      this.$router.push('/home')
    }
  }
}
</script>

<style scoped>
/* Remove fancy gradients and cartoonish colors, keep soft blue-white theme */
body {
  font-family: 'Inter', sans-serif;
}
</style>
