<template>
  <div class="bg-transparent p-6 shadow-sunshot rounded-sunshot min-h-[420px] transform transition duration-300 hover:shadow-sunshot-lg hover:-translate-y-1">
    <div class="flex items-start justify-between mb-4">
      <button class="hover:opacity-80" aria-label="wishlist">
        <img :src="heartIcon" alt="wishlist" class="w-5 h-5" />
      </button>
      <span v-if="discount" class="text-off-white bg-red-orange text-xs font-semibold px-2 py-0.5 rounded-none">{{ discount }}</span>
    </div>

    <div class="flex items-center justify-center h-56 mb-6">
      <img :src="imageSrc" :alt="title" class="max-h-full object-contain" />
    </div>

    <div class="text-center">
      <h3 class="text-md text-tar mb-2">{{ title }}</h3>
      <div class="text-sm text-red-orange font-bold">
        {{ price }}$ <span v-if="oldPrice" class="text-tar line-through ml-1">{{ oldPrice }}$</span>
      </div>
      <div class="text-yellow text-xs mt-1">{{ rating }}</div>
      <div class="mt-4 flex justify-center">
        <BaseButton :icon="cartIcon">Add to Cart</BaseButton>
      </div>
    </div>
  </div>
</template>

<script>
import BaseButton from './BaseButton.vue'

const cartIcon = new URL('../assets/fi_shopping-cart.svg', import.meta.url).href;
const heartIcon = new URL('../assets/fi_heart.png', import.meta.url).href;

export default {
  name: 'ProductCard',
  components: { BaseButton },
  props: {
    imageSrc: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: [String, Number], required: true },
    oldPrice: { type: [String, Number], default: '' },
    discount: { type: String, default: '' },
    rating: { type: String, default: '★★★★★' }
  },
  data() {
    return {
      cartIcon,
      heartIcon,
    }
  }
}
</script>
