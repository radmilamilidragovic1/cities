import { reactive } from 'vue'

export const store = reactive({
    user: null,
    cities: [
        {
            id: 1,
            name: 'Sarajevo',
            population: '395.133',
            climate: 'Kontinentalna',
            image: '🏛️',
            restaurants: ['Ćevabdžinica Željo', 'Dveri', 'Park Princeva'],
            landmarks: ['Baščaršija', 'Vijećnica', 'Tunel spasa'],
            coordinates: { lat: 43.8563, lon: 18.4131 }
        },
        {
            id: 2,
            name: 'Banja Luka',
            population: '185.042',
            climate: 'Kontinentalna',
            image: '🏰',
            restaurants: ['Kazamat', 'Mala Stanica', 'Vrbas'],
            landmarks: ['Kastel', 'Ferhadija džamija', 'Banski dvor'],
            coordinates: { lat: 44.7666, lon: 17.1736 }
        },
        {
            id: 3,
            name: 'Tuzla',
            population: '110.979',
            climate: 'Kontinentalna',
            image: '⛰️',
            restaurants: ['Zlatna ribica', 'Pannonica', 'Slana banja'],
            landmarks: ['Slana jezera', 'Turalibegova džamija', 'Gradski park'],
            coordinates: { lat: 44.5386, lon: 18.6708 }
        },
        {
            id: 4,
            name: 'Zenica',
            population: '110.663',
            climate: 'Kontinentalna',
            image: '🏭',
            restaurants: ['Stari grad', 'Bosna', 'Zeničanka'],
            landmarks: ['Stari grad', 'Kamberović kuća', 'Gradski stadion'],
            coordinates: { lat: 44.2031, lon: 17.9061 }
        },
        {
            id: 5,
            name: 'Mostar',
            population: '105.797',
            climate: 'Mediteranska',
            image: '🌉',
            restaurants: ['Hindin han', 'Sadrvan', 'Restoran Stari most'],
            landmarks: ['Stari most', 'Koski Mehmed-pašina džamija', 'Blagaj'],
            coordinates: { lat: 43.3438, lon: 17.8078 }
        }
    ],

    // Metode za upravljanje gradovima
    addCity(city) {
        const newCity = {
            ...city,
            id: this.cities.length + 1,
            coordinates: city.coordinates || { lat: 43.8563, lon: 18.4131 } // Default Sarajevo
        }
        this.cities.push(newCity)
        return newCity
    },

    getCityById(id) {
        return this.cities.find(city => city.id === parseInt(id))
    },

    searchCities(query) {
        if (!query) return this.cities
        return this.cities.filter(city =>
            city.name.toLowerCase().includes(query.toLowerCase())
        )
    },

    // Metode za upravljanje korisnikom
    login(userData) {
        this.user = userData
        localStorage.setItem('user', JSON.stringify(userData))
    },

    logout() {
        this.user = null
        localStorage.removeItem('user')
    },

    // Inicijalizacija iz localStorage
    init() {
        const savedUser = localStorage.getItem('user')
        if (savedUser) {
            this.user = JSON.parse(savedUser)
        }

        const savedCities = localStorage.getItem('cities')
        if (savedCities) {
            this.cities = JSON.parse(savedCities)
        }
    },

    // Spremanje u localStorage
    save() {
        localStorage.setItem('cities', JSON.stringify(this.cities))
        if (this.user) {
            localStorage.setItem('user', JSON.stringify(this.user))
        }
    }
})

// Inicijaliziraj store
store.init()

// Automatsko spremanje promjena
const originalAddCity = store.addCity
store.addCity = function(city) {
    const result = originalAddCity.call(this, city)
    this.save()
    return result
}