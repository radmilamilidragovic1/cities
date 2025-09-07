<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
}

.bg-bosnia {
  background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
  url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><rect fill="%23003087" width="1200" height="600"/><polygon fill="%23FFCD00" points="0,0 400,0 200,200"/><polygon fill="%23FFCD00" points="400,200 600,0 800,200"/><polygon fill="%23FFCD00" points="800,400 1000,200 1200,400"/></svg>');
  background-size: cover;
  background-position: center;
}

.card-hover {
  transition: all 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}
</style>