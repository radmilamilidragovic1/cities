<template>
  <div class="min-h-screen bg-login bg-cover bg-center flex items-center justify-center p-4">
    <div class="glass-card rounded-3xl shadow-2xl p-8 w-full max-w-md transform hover:scale-105 transition-all duration-300">
      <div class="text-center mb-8">
        <div class="flag-animation mb-4">
          <h1 class="text-4xl font-black gradient-text mb-2">🇧🇦 Gradovi BiH</h1>
        </div>
        <p class="text-gray-700 text-lg font-medium">{{ isLogin ? 'Dobrodošli nazad' : 'Pridružite nam se' }}</p>
        <div class="auth-indicator mt-2">
          <span class="text-sm text-blue-600 font-semibold">{{ isLogin ? '🔐 Prijava' : '✨ Registracija' }}</span>
        </div>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div v-if="!isLogin" class="form-group">
          <label class="form-label">👤 Ime</label>
          <input
              v-model="name"
              type="text"
              required
              class="form-input"
              placeholder="Unesite vaše ime"
          >
        </div>

        <div class="form-group">
          <label class="form-label">📧 Email</label>
          <input
              v-model="email"
              type="email"
              required
              class="form-input"
              placeholder="ime@example.com"
          >
        </div>

        <div class="form-group">
          <label class="form-label">🔒 Lozinka</label>
          <input
              v-model="password"
              type="password"
              required
              class="form-input"
              placeholder="Unesite lozinku"
          >
        </div>

        <div v-if="!isLogin" class="form-group">
          <label class="form-label">🔐 Potvrdi lozinku</label>
          <input
              v-model="confirmPassword"
              type="password"
              required
              class="form-input"
              placeholder="Ponovite lozinku"
          >
        </div>

        <button
            type="submit"
            class="submit-btn"
        >
          <span class="btn-text">{{ isLogin ? '🚀 Prijavite se' : '🎉 Registrirajte se' }}</span>
        </button>
      </form>

      <div class="mt-8 text-center">
        <div class="divider">
          <span class="divider-text">ili</span>
        </div>
        <button
            @click="toggleMode"
            class="toggle-btn"
        >
          {{ isLogin ? '✨ Nemate račun? Registrirajte se' : '🔐 Već imate račun? Prijavite se' }}
        </button>
      </div>

      <!-- Decorative elements -->
      <div class="floating-elements">
        <div class="floating-circle circle-1"></div>
        <div class="floating-circle circle-2"></div>
        <div class="floating-circle circle-3"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '@/store.js'

export default {
  name: 'LoginPage',
  data() {
    return {
      isLogin: true,
      email: '',
      password: '',
      name: '',
      confirmPassword: ''
    }
  },
  methods: {
    handleSubmit() {
      if (this.isLogin) {
        if (this.email && this.password) {
          store.user = {
            name: this.name || this.email.split('@')[0],
            email: this.email
          }
          this.$router.push('/home')
        } else {
          alert('Molimo unesite email i lozinku!')
        }
      } else {
        if (this.name && this.email && this.password && this.password === this.confirmPassword) {
          store.user = { name: this.name, email: this.email }
          this.$router.push('/home')
        } else {
          alert('Molimo ispunite sva polja ispravno!')
        }
      }
    },
    toggleMode() {
      this.isLogin = !this.isLogin
      this.email = ''
      this.password = ''
      this.name = ''
      this.confirmPassword = ''
    }
  }
}
</script>

<style scoped>
/* Background and layout */
.min-h-screen {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.bg-login {
  background-image: url('@/assets/trebinje.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  position: relative;
}

.bg-login::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.4) 0%, rgba(118, 75, 162, 0.4) 100%);
  animation: backgroundShift 20s ease-in-out infinite;
}

@keyframes backgroundShift {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.6; }
}

/* Glass card effect */
.glass-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow:
      0 25px 50px -12px rgba(0, 0, 0, 0.25),
      0 0 0 1px rgba(255, 255, 255, 0.2) inset;
  position: relative;
  overflow: hidden;
  z-index: 10;
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

/* Typography */
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.flag-animation {
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

.auth-indicator {
  padding: 4px 12px;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 20px;
  display: inline-block;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

/* Form styling */
.form-group {
  position: relative;
  animation: slideInUp 0.6s ease-out;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.form-input {
  width: 100%;
  padding: 16px 20px;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow:
      0 0 0 4px rgba(59, 130, 246, 0.1),
      0 4px 12px rgba(59, 130, 246, 0.15);
  background: rgba(255, 255, 255, 0.95);
  transform: translateY(-2px);
}

.form-input::placeholder {
  color: #9ca3af;
  font-style: italic;
}

/* Button styling */
.submit-btn {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.5);
}

.submit-btn:active {
  transform: translateY(0);
}

.btn-text {
  position: relative;
  z-index: 2;
}

.submit-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.submit-btn:hover::before {
  left: 100%;
}

/* Divider */
.divider {
  position: relative;
  margin: 24px 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #d1d5db, transparent);
}

.divider-text {
  background: rgba(255, 255, 255, 0.9);
  padding: 0 16px;
  color: #6b7280;
  font-size: 14px;
  position: relative;
  z-index: 1;
  display: inline-block;
  margin: 0 auto;
}

/* Toggle button */
.toggle-btn {
  color: #3b82f6;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  padding: 12px 24px;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
}

.toggle-btn:hover {
  background: rgba(59, 130, 246, 0.1);
  color: #1d4ed8;
  transform: translateY(-1px);
}

/* Floating decorative elements */
.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.floating-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 60px;
  height: 60px;
  top: 10%;
  right: 10%;
  animation-delay: 0s;
}

.circle-2 {
  width: 40px;
  height: 40px;
  bottom: 20%;
  left: 15%;
  animation-delay: 2s;
}

.circle-3 {
  width: 80px;
  height: 80px;
  top: 60%;
  right: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.8;
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive design */
@media (max-width: 640px) {
  .glass-card {
    margin: 16px;
    padding: 24px;
  }

  .gradient-text {
    font-size: 2rem;
  }

  .form-input {
    padding: 14px 16px;
  }

  .submit-btn {
    padding: 14px 20px;
  }
}

/* Focus states for accessibility */
.form-input:focus,
.submit-btn:focus,
.toggle-btn:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>
