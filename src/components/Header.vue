<template>
  <header class="sticky top-0 z-50">
    <!-- Top Banner -->
    <div class="bg-tar text-off-white h-8 flex items-center">
      <div class="container">
        <div class="flex justify-center items-center gap-5">
          <p class="text-sm font-normal">Free Shipping on all orders above 799 EGP</p>
          <span class="text-yellow text-sm font-bold underline cursor-pointer hover:text-yellow-400 transition-colors duration-300">
            Shop Now
          </span>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <nav class="bg-off-white shadow-md h-18 flex items-center">
      <div class="container">
        <div class="flex justify-between items-center">
          <!-- Logo -->
          <div class="flex items-center">
            <Logo :width="150" :height="50" fill-color="#0e071c" />
          </div>

          <!-- Navigation Links -->
          <ul class="hidden md:flex list-none gap-20">
            <li><router-link to="/" class="text-tar hover:text-red-orange transition-colors duration-300 font-medium">Home</router-link></li>
            <li><router-link to="/about" class="text-tar hover:text-red-orange transition-colors duration-300 font-medium">About Us</router-link></li>
            <li><router-link to="/contact" class="text-tar hover:text-red-orange transition-colors duration-300 font-medium">Contact Us</router-link></li>
          </ul>

          <!-- Right Side Icons -->
          <div class="flex gap-4 items-center">
            <button class="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
            </button>
            <button class="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
            <button class="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
import Logo from './Logo.vue'

export default {
  name: 'Header',
  components: {
    Logo
  }
}
</script>

<style scoped>
.nav-icon {
  background: none;
  border: none;
  color: #0e071c;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-icon:hover {
  background: #f0f1f7;
  color: #c63a1e;
}
</style>
