<template>
  <!-- City Detail Page -->
  <div  :style="{ backgroundImage: selectedCity ? `url(${backgroundImage})` : '' }"  class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
    <div class="container mx-auto px-4 py-8 relative z-10">
      <!-- Enhanced Header -->
      <div class="flex items-center justify-between mb-16">
        <button
            @click="goHome"
            class="group glass-effect text-gray-800 px-10 py-5 rounded-3xl hover:bg-white/80 transition-all duration-500 font-bold shadow-2xl hover:shadow-white/25 transform hover:scale-110 border border-white/40 hover:border-white/60"
        >
          <span class="group-hover:-translate-x-2 transition-transform duration-500 inline-block text-xl">←</span>
          <span class="ml-2">Nazad na početnu</span>
        </button>

        <div class="glass-effect text-gray-700 text-right rounded-2xl px-6 py-4 border border-white/20">
          <div class="text-lg font-bold gradient-text">Bosna i Hercegovina</div>
          <div class="text-sm text-gray-600 font-medium">🏛️ Turistički vodič</div>
        </div>
      </div>

      <!-- Beautiful City Content Grid -->
      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Enhanced City Info Card -->
        <div class="glass-effect rounded-3xl shadow-2xl p-12 border border-white/30 hover:shadow-3xl transition-all duration-700 transform hover:scale-[1.02] relative overflow-hidden floating-animation">
          <!-- Background decorations -->
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-400/10 to-transparent rounded-bl-3xl"></div>
          <div class="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-400/10 to-transparent rounded-tr-3xl"></div>

          <div class="text-center mb-10 relative z-10">
            <!-- Beautiful City Image with Effects -->
            <div class="relative inline-block mb-8">
              <div class="w-48 h-32 rounded-3xl overflow-hidden shadow-2xl animate-pulse">
                <img
                    :src="selectedCity.image"
                    :alt="selectedCity.name"
                    class="w-full h-full object-cover"
                    @error="handleCityImageError"
                >
              </div>
              <div class="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-3xl blur-2xl scale-150 shimmer"></div>
            </div>

            <!-- Enhanced City Name -->
            <h1 class="text-6xl font-black gradient-text mb-6 tracking-tight">
              {{ selectedCity.name }}
            </h1>

            <!-- Enhanced City Info Grid -->
            <div class="space-y-6">
              <!-- Population Badge -->
              <div class="glass-effect rounded-3xl p-6 inline-block border border-blue-200/30 shadow-lg">
                <p class="text-2xl text-gray-800 font-bold flex items-center justify-center">
                  <span class="text-3xl mr-3 animate-pulse">👥</span>
                  <span class="gradient-text">{{ selectedCity.population }}</span>
                  <span class="ml-2 text-gray-600">stanovnika</span>
                </p>
              </div>

              <!-- Additional City Info -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                <!-- Founded Year -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <div class="w-8 h-8 mx-auto mb-2">
                    <svg viewBox="0 0 24 24" class="w-full h-full text-amber-600" fill="currentColor">
                      <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                    </svg>
                  </div>
                  <div class="text-sm text-gray-600 mb-1">Osnovan</div>
                  <div class="font-bold text-gray-800">{{ getCityFoundedYear(selectedCity.name) }}</div>
                </div>

                <!-- Area -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <div class="w-8 h-8 mx-auto mb-2">
                    <svg viewBox="0 0 24 24" class="w-full h-full text-green-600" fill="currentColor">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                  </div>
                  <div class="text-sm text-gray-600 mb-1">Površina</div>
                  <div class="font-bold text-gray-800">{{ getCityArea(selectedCity.name) }} km²</div>
                </div>

                <!-- Region -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <div class="w-8 h-8 mx-auto mb-2">
                    <svg viewBox="0 0 24 24" class="w-full h-full text-blue-600" fill="currentColor">
                      <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM10 5.47l4 1.4v11.66l-4-1.4V5.47z"/>
                    </svg>
                  </div>
                  <div class="text-sm text-gray-600 mb-1">Regija</div>
                  <div class="font-bold text-gray-800">{{ getCityRegion(selectedCity.name) }}</div>
                </div>

                <!-- Altitude -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <div class="w-8 h-8 mx-auto mb-2">
                    <svg viewBox="0 0 24 24" class="w-full h-full text-gray-600" fill="currentColor">
                      <path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z"/>
                    </svg>
                  </div>
                  <div class="text-sm text-gray-600 mb-1">Nadmorska visina</div>
                  <div class="font-bold text-gray-800">{{ getCityAltitude(selectedCity.name) }} m</div>
                </div>

                <!-- Coordinates -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <div class="w-8 h-8 mx-auto mb-2">
                    <svg viewBox="0 0 24 24" class="w-full h-full text-red-600" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div class="text-sm text-gray-600 mb-1">Koordinate</div>
                  <div class="font-bold text-gray-800">{{ coordinates.lat.toFixed(4) }}, {{ coordinates.lon.toFixed(4) }}</div>
                </div>

                <!-- Official Website -->
                <div class="glass-effect rounded-2xl p-4 border border-white/20 text-center hover:bg-white/80 transition-all duration-300">
                  <a :href="getOfficialWebsite(selectedCity.name)" target="_blank" class="block group">
                    <div class="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                      <svg viewBox="0 0 24 24" class="w-full h-full text-purple-600" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div class="text-sm text-gray-600 mb-1">Službena stranica</div>
                    <div class="font-bold text-blue-600 group-hover:text-blue-700">Posjeti</div>
                  </a>
                </div>
              </div>
            </div>

            <!-- Map Section -->
            <div class="mt-12">
              <h3 class="text-2xl font-bold gradient-text mb-6 flex items-center justify-center">
                <div class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                Lokacija
              </h3>

              <div class="relative mb-8">
                <div id="map" class="w-full h-80 rounded-2xl shadow-lg border border-white/30"></div>
                <div class="absolute bottom-4 left-4 glass-effect rounded-xl px-4 py-2 border border-white/30">
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span class="text-sm font-medium text-gray-700">{{ selectedCity.name }}</span>
                  </div>
                </div>
              </div>

              <!-- Official Website Iframe -->
              <div class="mt-8">
                <h4 class="text-xl font-bold gradient-text mb-4 flex items-center justify-center">
                  <div class="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center mr-3">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                    </svg>
                  </div>
                  Službena stranica
                </h4>
                <div class="relative rounded-2xl overflow-hidden shadow-lg border border-white/30">
                  <iframe
                      :src="getOfficialWebsite(selectedCity.name)"
                      class="w-full h-96 rounded-2xl"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Enhanced Details Section -->
        <div class="space-y-8">
          <!-- Description Card -->
          <div class="glass-effect rounded-2xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 group">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div class="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <span class="gradient-text">O gradu</span>
            </h3>
            <p class="text-gray-700 text-lg leading-relaxed">{{ getCityDescription(selectedCity.name) }}</p>
          </div>

          <!-- Climate Card -->
          <div class="glass-effect rounded-2xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 group">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                </svg>
              </div>
              <span class="gradient-text">Klima</span>
            </h3>
            <p class="text-gray-700 text-lg leading-relaxed font-medium">{{ selectedCity.climate }}</p>
          </div>

          <!-- Attractions Card -->
          <div class="glass-effect rounded-2xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 group">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div class="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <span class="gradient-text">Atrakcije</span>
            </h3>
            <div class="space-y-4">
              <div v-for="(attraction, index) in getCityAttractions(selectedCity.name)" :key="index" class="glass-effect rounded-2xl p-4 border border-white/20 hover:bg-white/80 transition-all duration-300 group/attraction">
                <div class="flex items-start space-x-4">
                  <!-- Attraction Image -->
                  <div class="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden shadow-lg">
                    <img
                        :src="attraction.image"
                        :alt="attraction.name"
                        class="w-full h-full object-cover group-hover/attraction:scale-110 transition-transform duration-300"
                        @error="handleAttractionImageError"
                    >
                  </div>

                  <!-- Attraction Details -->
                  <div class="flex-1">
                    <h4 class="font-bold text-gray-800 mb-2">{{ attraction.name }}</h4>

                    <!-- Star Rating -->
                    <div class="flex items-center space-x-1 mb-2">
                      <span v-for="star in 5" :key="star" class="text-lg">
                        {{ star <= attraction.rating ? '⭐' : '☆' }}
                      </span>
                      <span class="text-sm text-gray-600 ml-2">({{ attraction.rating }}/5)</span>
                    </div>

                    <!-- Category Badge -->
                    <div class="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-medium rounded-full">
                      {{ attraction.category }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Beautiful Weather Section -->
      <div v-if="weather" class="mt-16">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Current Weather Card -->
          <div class="glass-effect rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-400/20 to-cyan-400/20 rounded-bl-3xl"></div>

            <h3 class="text-3xl font-bold gradient-text mb-8 flex items-center">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                </svg>
              </div>
              Trenutno vrijeme
            </h3>

            <div class="text-center mb-8">
              <div class="text-8xl mb-4 animate-pulse">{{ weather.current.icon }}</div>
              <div class="text-5xl font-bold gradient-text mb-2">{{ weather.current.temp }}°C</div>
              <p class="text-xl text-gray-600 capitalize font-medium">{{ weather.current.condition }}</p>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="text-center glass-effect rounded-2xl p-4 border border-white/20">
                <div class="text-2xl mb-2">💧</div>
                <div class="text-sm text-gray-600">Vlažnost</div>
                <div class="text-lg font-bold text-gray-800">{{ weather.current.humidity }}%</div>
              </div>
              <div class="text-center glass-effect rounded-2xl p-4 border border-white/20">
                <div class="text-2xl mb-2">💨</div>
              </div>
            </div>
          </div>

          <!-- 5-Day Forecast -->
          <div class="glass-effect rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
            <div class="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-tr-3xl"></div>

            <h3 class="text-3xl font-bold gradient-text mb-8 flex items-center">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
              5-dnevna prognoza
            </h3>

            <div class="space-y-4">
              <div v-for="day in weather.forecast" :key="day.day" class="flex items-center justify-between glass-effect rounded-2xl p-4 border border-white/20 hover:bg-white/80 transition-all duration-300">
                <div class="flex items-center space-x-4">
                  <div class="text-3xl">{{ day.icon }}</div>
                  <div>
                    <div class="font-bold text-gray-800">{{ day.day }}</div>
                    <div class="text-sm text-gray-600 capitalize">{{ day.condition }}</div>
                  </div>
                </div>
                <div class="text-2xl font-bold gradient-text">{{ day.temp }}°C</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

* {
  font-family: 'Inter', sans-serif;
}

.glass-effect {
  backdrop-filter: blur(15px);
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.floating-animation {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.shimmer {
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
  background-size: 200% 100%;
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

</style>
<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default {
    name: 'TuristickiVodic',
    data() {
      return {
        selectedCityId: null,
        weather: null,
        cities: [
          {
            id: 1,
            name: "Sarajevo",
            population: "395.133",
            climate: "Umjereno kontinentalna klima sa toplim ljetima i hladnim zimama. Prosječna temperatura u ljeto je oko 20°C, a u zimi oko 0°C.",
            image: new URL('@/assets/sarajevo.jpg', import.meta.url).href
          },
          {
            id: 2,
            name: "Banja Luka",
            population: "185.042",
            climate: "Umjereno kontinentalna klima. Ljeta su topla sa prosječnom temperaturom od 21°C, zime su umjereno hladne sa temperaturom oko 1°C.",
            image: new URL('@/assets/banjaluka.webp', import.meta.url).href
          },
          {
            id: 3,
            name: "Tuzla",
            population: "110.979",
            climate: "Kontinentalna klima sa toplim ljetima i hladnim zimama. Poznata po slanim jezerima koja održavaju specifičnu mikroklima.",
            image: new URL('@/assets/tuzla.jpg', import.meta.url).href
          },
          {
            id: 4,
            name: "Zenica",
            population: "110.663",
            climate: "Umjereno kontinentalna klima. Ljeta su topla, zime hladne sa čestim snijegom. Prosječna godišnja temperatura je oko 10°C.",
            image: new URL('@/assets/zenica.jpg', import.meta.url).href
          },
          {
            id: 5,
            name: "Mostar",
            population: "105.797",
            climate: "Mediteranska klima sa toplim, suhim ljetima i blagim zimama. Prosječna temperatura u ljeto je 26°C, u zimi 7°C.",
            image: new URL('@/assets/mostar.jpg', import.meta.url).href
          }
        ],
        cityBackgrounds: {
          'Sarajevo': new URL('@/assets/sarajevo.jpg', import.meta.url).href,
          'Banja Luka': new URL('@/assets/banjaluka.webp', import.meta.url).href,
          'Tuzla': new URL('@/assets/tuzla.jpg', import.meta.url).href,
          'Zenica': new URL('@/assets/zenica.jpg', import.meta.url).href,
          'Mostar': new URL('@/assets/mostar.jpg', import.meta.url).href
        }
      }
    },
    computed: {
      selectedCity() {
        return this.cities.find(city => city.id === this.selectedCityId);
      },
      backgroundImage() {
        return this.selectedCity ? this.cityBackgrounds[this.selectedCity.name] : null;
      },
      coordinates() {
        const coordinates = {
          'Sarajevo': { lat: 43.8563, lon: 18.4131 },
          'Banja Luka': { lat: 44.7666, lon: 17.1736 },
          'Tuzla': { lat: 44.5386, lon: 18.6708 },
          'Zenica': { lat: 44.2031, lon: 17.9061 },
          'Mostar': { lat: 43.3438, lon: 17.8078 }
        };
        return coordinates[this.selectedCity?.name] || coordinates['Sarajevo'];
      }
    },
    watch: {
      selectedCityId: {
        /*handler(newId) {
          if (newId && this.selectedCity) {
            this.fetchWeather();
            this.$nextTick(() => {
              this.initMap();
            });
          }
        },*/
        immediate: true
      }
    },
    mounted() {
      // Postavi selectedCityId iz route parametra
      this.selectedCityId = Number(this.$route.params.id);
    },
    methods: {
      goHome() {
        this.selectedCityId = null;
        this.weather = null;
        this.$router.push('/'); // ovo šalje korisnika na početnu rutu
      },

      async fetchWeather() {
        try {
          const coords = this.coordinates;
          const API_KEY = "98832f48458d4b42759db4b871e5e349";

          const currentResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric&lang=hr`);
          const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric&lang=hr`);

          if (currentResponse.ok && forecastResponse.ok) {
            const currentData = await currentResponse.json();
            currentData.wind = undefined;
            const forecastData = await forecastResponse.json();

            const getWeatherIcon = (iconCode) => {
              const iconMap = {
                '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '☁️',
                '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
                '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
                '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️',
                '50d': '🌫️', '50n': '🌫️'
              };
              return iconMap[iconCode] || '🌤️';
            };

            const dailyForecast = [];
            const days = ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota'];

            for (let i = 0; i < 5; i++) {
              const date = new Date();
              date.setDate(date.getDate() + i);
              const dayName = i === 0 ? 'Danas' : i === 1 ? 'Sutra' : days[date.getDay()];

              const dayData = forecastData.list.find(item => {
                const itemDate = new Date(item.dt * 1000);
                return itemDate.getDate() === date.getDate() && itemDate.getHours() === 12;
              }) || forecastData.list[i * 8];

              if (dayData) {
                dailyForecast.push({
                  day: dayName,
                  temp: Math.round(dayData.main.temp),
                  condition: dayData.weather[0].description,
                  icon: getWeatherIcon(dayData.weather[0].icon)
                });
              }
            }

            this.weather = {
              current: {
                temp: Math.round(currentData.main.temp),
                condition: currentData.weather[0].description,
                icon: getWeatherIcon(currentData.weather[0].icon),
                humidity: currentData.main.humidity,
              },
              forecast: dailyForecast
            };
          }
        } catch (error) {
          console.error("Greška pri dohvaćanju vremenske prognoze:", error);
        }
      },

      initMap() {
        const mapElement = document.getElementById("map");
        if (mapElement && this.selectedCity) {
          mapElement.innerHTML = '';
          const map = L.map("map").setView([this.coordinates.lat, this.coordinates.lon], 12);
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          }).addTo(map);

          L.marker([this.coordinates.lat, this.coordinates.lon])
              .addTo(map)
              .bindPopup(`${this.selectedCity.name}`)
              .openPopup();
        }
      },

      getOfficialWebsite(cityName) {
        const websites = {
          'Sarajevo': 'https://www.sarajevo.ba',
          'Banja Luka': 'https://www.banjaluka.rs',
          'Tuzla': 'https://www.tuzla.ba',
          'Zenica': 'https://www.zenica.ba',
          'Mostar': 'https://www.mostar.ba'
        };
        return websites[cityName] || 'https://www.sarajevo.ba';
      },
    getCityDescription(cityName) {
      const citiesInfo = {
        'Sarajevo': "Sarajevo, glavni grad Bosne i Hercegovine, poznat je po spoju istoka i zapada. Grad je bogat kulturnim naslijeđem, historijskim znamenitostima i multikulturalnim duhom.",
        'Banja Luka': "Banja Luka je drugi najveći grad u BiH i administrativni centar Republike Srpske. Poznata je po zelenilu, Vrbasu i bogatoj kulturno-historijskoj baštini.",
        'Mostar': "Mostar je smješten na rijeci Neretvi i najpoznatiji je po svom Starom mostu. Grad simbolizira spoj različitih kultura i jedno je od najposjećenijih turističkih odredišta u BiH.",
        'Zenica': "Zenica je industrijski i kulturni centar centralne Bosne. Poznata je po čeličani, sportskim manifestacijama i bogatom kulturnom životu.",
        'Tuzla': "Tuzla je poznata kao grad soli i univerzitetski centar. Posebno je poznata po Panonskim jezerima – jedinstvenim slanim jezerima u Evropi."
      };
      return citiesInfo[cityName] || "Prekrasan grad u Bosni i Hercegovini sa bogatom historijom i kulturom.";
    },

    getCityFoundedYear(cityName) {
      const foundedYears = { 'Sarajevo': '1461. godina', 'Banja Luka': '1494. godina', 'Mostar': '1452. godina', 'Zenica': '1436. godina', 'Tuzla': '950. godina' };
      return foundedYears[cityName] || 'Nepoznato';
    },

    getCityArea(cityName) {
      const areas = { 'Sarajevo': '141.5', 'Banja Luka': '96.2', 'Mostar': '1.175', 'Zenica': '503.4', 'Tuzla': '294.5' };
      return areas[cityName] || 'N/A';
    },

    getCityAltitude(cityName) {
      const altitudes = { 'Sarajevo': '518', 'Banja Luka': '163', 'Mostar': '60', 'Zenica': '316', 'Tuzla': '239' };
      return altitudes[cityName] || 'N/A';
    },

    getCityRegion(cityName) {
      const regions = { 'Sarajevo': 'Centralna Bosna', 'Banja Luka': 'Bosanska Krajina', 'Mostar': 'Hercegovina', 'Zenica': 'Centralna Bosna', 'Tuzla': 'Sjeveroistočna Bosna' };
      return regions[cityName] || 'Bosna i Hercegovina';
    },

    getCityAttractions(cityName) {
      const attractionsData = {
        'Sarajevo': [
          { name: "Baščaršija – stara osmanska čaršija", rating: 5, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Gazi Husrev-begova džamija", rating: 5, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop" },
          { name: "Latinska ćuprija", rating: 4, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Vijećnica", rating: 5, category: "Arhitektura", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop" },
          { name: "Avaz Twist Tower", rating: 4, category: "Moderna arhitektura", image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=400&h=300&fit=crop" }
        ],
        'Banja Luka': [
          { name: "Tvrđava Kastel", rating: 5, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=300&fit=crop" },
          { name: "Banj brdo", rating: 4, category: "Priroda", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
          { name: "Ferhadija džamija", rating: 5, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop" },
          { name: "Hram Hrista Spasitelja", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Vrbas i rafting staze", rating: 5, category: "Avantura", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop" }
        ],
        'Mostar': [
          { name: "Stari most (UNESCO)", rating: 5, category: "UNESCO baština", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Stari grad", rating: 5, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=300&fit=crop" },
          { name: "Kujundžiluk – stara čaršija", rating: 4, category: "Trgovina", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Koski Mehmed-pašina džamija", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop" },
          { name: "Crkva Svete Trojice", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Franjevačka crkva", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=300&fit=crop" },
          { name: "Blagaj Tekija (u blizini grada)", rating: 5, category: "Priroda i duhovnost", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" }
        ],
        'Zenica': [
          { name: "Stari grad Vranduk", rating: 4, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=300&fit=crop" },
          { name: "Kamberovića polje", rating: 4, category: "Sport", image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=400&h=300&fit=crop" },
          { name: "Zenica City Centar", rating: 3, category: "Trgovina", image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=400&h=300&fit=crop" },
          { name: "Bosansko narodno pozorište", rating: 4, category: "Kultura", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Begova džamija", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=400&h=300&fit=crop" }
        ],
        'Tuzla': [
          { name: "Panonska jezera", rating: 5, category: "Priroda", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
          { name: "Gradska džamija Tuzla", rating: 4, category: "Vjerski objekat", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Solni basen – rudnik soli", rating: 5, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=300&fit=crop" },
          { name: "Kapija", rating: 3, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
          { name: "Tuzlanski mostovi", rating: 4, category: "Historijska znamenitost", image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=400&h=300&fit=crop" }
        ]
      };
      return attractionsData[cityName] || [];
    }
  }
}
</script>

