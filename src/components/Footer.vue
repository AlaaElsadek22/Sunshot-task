<template>
  <footer class="bg-tar text-off-white py-12 border-t-2 border-dotted border-grey">
    <div class="container">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-8" style="gap: 230px;">
        <!-- Customer Care Column -->
        <div>
          <h3 class="text-xl font-bold mb-5 text-off-white whitespace-nowrap">Customer Care</h3>
          <ul class="space-y-3">
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">FAQ</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Shipping & Returns</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Track Your Order</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Contact Us</a></li>
          </ul>
        </div>

        <!-- About SunShot Column -->
        <div>
          <h3 class="text-xl font-bold mb-5 text-off-white whitespace-nowrap">About SunShot</h3>
          <ul class="space-y-3">
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Our Story</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Ingredients & Formulas</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Sustainability</a></li>
          </ul>
        </div>

        <!-- Shop Column -->
        <div>
          <h3 class="text-xl font-bold mb-5 text-off-white whitespace-nowrap">Shop</h3>
          <ul class="space-y-3">
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">All Products</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Face Sunscreens</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Body Oils</a></li>
            <li><a href="#" class="text-grey hover:text-off-white transition-colors duration-300 text-sm">Hair Oils</a></li>
          </ul>
        </div>

        <!-- Newsletter & Social Column -->
        <div class="lg:col-span-1 mr-20">
          <h3 class="text-4xl font-extrabold mb-2 text-off-white whitespace-nowrap">STAY BEAUTY & SAVE!</h3>
          <p class="text-grey text-sm mb-5 whitespace-nowrap">Subscribe for 10% off your first order</p>
          
          <div class="flex mb-6 border-b border-off-white w-fit">
            <input 
              type="email" 
              placeholder="Your Email" 
              class="bg-transparent border-none outline-none text-sm text-off-white placeholder-grey pb-2 w-64"
            >
            <button class="bg-transparent border-none cursor-pointer flex items-center justify-center transition-colors duration-300 hover:opacity-70">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-off-white">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12,5 19,12 12,19"></polyline>
              </svg>
            </button>
          </div>

          <div class="flex gap-4">
            <a href="#" class="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
                <a href="#" class="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
            <a href="#" class="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" class="social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.214-.366a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="border-t border-grey pt-6">
        <div class="flex justify-start">
          <Logo :width="200" :height="60" fill-color="#f0f1f7" />
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import Logo from './Logo.vue'

export default {
  name: 'Footer',
  components: {
    Logo
  }
}
</script>

<style scoped>
.social-link {
  color: #f0f1f7;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
}

.social-link:hover {
  color: #ffca5f;
  background: transparent;
}
</style>
