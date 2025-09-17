<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-off-white pt-12 pb-0 min-h-[700px] overflow-hidden">
      <!-- Abstract Red Shape - Left Side (large, starting under navbar) -->
      <div class="absolute left-0 top-0 w-[900px] h-[700px] transform -translate-x-40 -translate-y-8">
        <img src="/src/assets/Ellipse 1.svg" alt="Abstract shape" class="w-full h-full object-contain" />
      </div>

      <div class="container relative z-10 -mt-4">
        <div class="grid grid-12 gap-24 items-center">
          <!-- Left Side - Text Content -->
          <div class="col-12 lg:col-6">
            <!-- Slogan -->
            <p class="text-md text-tar mb-4 font-medium">Yes girl, you're unique</p>
            
            <!-- Main Heading -->
            <h1 class="text-6xl text-tar mb-8 leading-tight font-normal" style="font-size: 64px;">
              <span class="block">Find <span class="font-bold">Beauty</span></span>
              <span class="block">And Define Yourself</span>
            </h1>
            
            <div class="flex gap-6">
              <BaseButton>Shop Now</BaseButton>
              <BaseButton variant="secondary">Learn More</BaseButton>
            </div>
          </div>

          <!-- Right Side - Product Display -->
          <div class="col-12 lg:col-6 relative">
            <!-- Hero Product Image -->
            <div class="flex justify-end items-center pr-0">
              <img src="/src/assets/heroo.svg" alt="Hero products" class="w-full max-w-2xl h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>

    

    <!-- Trust Bar -->
    <section class="bg-navy-royal py-8">
      <div class="container">
        <div class="flex items-center justify-between text-white">
          <!-- Left paragraph -->
          <p class="text-3xl font-medium text-left mr-[280px]">
            Trusted by over <span class="text-yellow font-normal">350,000+</span> Clients worldwide since 2005
          </p>

          <!-- Right side: Rating and Statistics -->
          <div class="flex items-center gap-36 ml-auto">
            <!-- Rating -->
            <div class="text-right">
              <div class="text-4xl font-bold mb-2 text-yellow">4.6</div>
              <div class="flex justify-end gap-1 mb-2">
                <span class="text-yellow">★★★★☆</span>
              </div>
              <p class="text-sm">Lorem sterhjv</p>
            </div>

            <!-- Statistics -->
            <div class="text-left">
              <div class="text-4xl font-bold mb-2 text-yellow">6M+</div>
              <p class="text-sm">lorem sdreh ugjkiou hukg<br>khkhvjfj</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Promotional Strip -->
    <section class="bg-baby-blue py-4 overflow-hidden">
      <div class="container">
        <div class="relative w-full">
          <div class="flex items-center gap-[100px] text-tar font-normal text-lg whitespace-nowrap animate-marquee">
            <div class="flex items-center gap-[100px] mr-[100px]">
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
            </div>
            <div class="flex items-center gap-[100px]">
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
              <img src="/src/assets/astric.svg" alt="separator" class="w-4 h-4" />
              <span>Get Discount Up To 25%</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="bg-off-white py-20">
      <div class="container">
        <!-- Heading -->
        <div class="text-center mb-12">
          <h2 class="text-tar text-3xl font-semibold mb-2">Our Featured Products</h2>
          <p class="text-tar text-sm">Get the skin you want to feel</p>
        </div>

        <!-- Products Grid with Chevrons -->
        <div class="relative">
          <!-- Left Chevron (outside grid, no circle) -->
          <button class="hidden md:flex items-center justify-center w-10 h-10 absolute -left-12 top-1/2 -translate-y-1/2 transition hover:opacity-80" aria-label="Previous">
            <img src="/src/assets/fi_chevron-left.svg" alt="prev" class="w-5 h-5" />
          </button>
          <!-- Right Chevron (outside grid, no circle) -->
          <button class="hidden md:flex items-center justify-center w-10 h-10 absolute -right-12 top-1/2 -translate-y-1/2 transition hover:opacity-80" aria-label="Next">
            <img src="/src/assets/fi_chevron-left.svg" alt="next" class="w-5 h-5 rotate-180" />
          </button>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              imageSrc="/src/assets/product 1.png"
              title="Natural Clay Pomade"
              :price="18"
              :oldPrice="20"
              discount="-20%"
              rating="★★★★★"
            />
            <ProductCard
              imageSrc="/src/assets/product 2.png"
              title="Natural Clay Pomade"
              :price="18"
              :oldPrice="20"
              discount="-20%"
              rating="★★★★★"
            />
            <ProductCard
              imageSrc="/src/assets/product 3.png"
              title="Natural Clay Pomade"
              :price="18"
              :oldPrice="20"
              discount="-20%"
              rating="★★★★★"
            />
            <ProductCard
              imageSrc="/src/assets/product 1.png"
              title="Natural Clay Pomade"
              :price="18"
              :oldPrice="20"
              discount="-20%"
              rating="★★★★★"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Our Benefits -->
    <section class="bg-off-white py-20">
      <div class="container">
        <div class="text-center mb-16">
          <h2 class="text-tar text-3xl font-semibold">Our Benefits</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <!-- Benefit 1 -->
          <div>
            <div class="flex justify-center mb-4">
              <img src="/src/assets/fi_box.svg" alt="Free Shipping" width="44" height="44" />
            </div>
            <div class="text-tar font-semibold mb-1">Free Shipping</div>
            <div class="text-tar text-sm">Free Shipping for orders over $100</div>
          </div>

          <!-- Benefit 2 -->
          <div>
            <div class="flex justify-center mb-4">
              <img src="/src/assets/fi_repeat.svg" alt="Returns" width="44" height="44" />
            </div>
            <div class="text-tar font-semibold mb-1">Returns</div>
            <div class="text-tar text-sm">Within 30 days for an exchange</div>
          </div>

          <!-- Benefit 3 -->
          <div>
            <div class="flex justify-center mb-4">
              <img src="/src/assets/fi_message-square.svg" alt="Online Support" width="44" height="44" />
            </div>
            <div class="text-tar font-semibold mb-1">Online Support</div>
            <div class="text-tar text-sm">24 hours a day 7 days a week</div>
          </div>

          <!-- Benefit 4 -->
          <div>
            <div class="flex justify-center mb-4">
              <img src="/src/assets/fi_credit-card.svg" alt="Flexible Payment" width="44" height="44" />
            </div>
            <div class="text-tar font-semibold mb-1">Flexible Payment</div>
            <div class="text-tar text-sm">Pay With Multiple Credit Cards</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="bg-off-white py-20">
      <div class="container">
        <!-- Header with arrows -->
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-tar text-3xl font-semibold">Testimonials</h2>
          <div class="flex gap-3">
            <button class="w-8 h-8 rounded-full border border-grey/60 text-tar flex items-center justify-center hover:bg-off-white" aria-label="Previous">
              <img src="/src/assets/fi_chevron-left.svg" alt="Previous" class="w-4 h-4" />
            </button>
            <button class="w-8 h-8 rounded-full border border-grey/60 text-tar flex items-center justify-center hover:bg-off-white" aria-label="Next">
              <img src="/src/assets/fi_chevron-left.svg" alt="Next" class="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>

        <!-- Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white rounded-sunshot shadow-sunshot p-6">
            <div class="text-yellow text-sm mb-3">★★★★★</div>
            <p class="text-tar text-sm leading-6 mb-6">
              I've been using the Hydrating Glow Serum for two weeks and my skin feels softer and looks brighter. It absorbs quickly without feeling sticky. Definitely my new favorite!
            </p>
            <div class="flex items-center gap-3">
              <img src="https://i.pravatar.cc/40?img=1" alt="avatar" class="w-8 h-8 rounded-full" />
              <div class="text-sm text-tar">Sara Amgad</div>
            </div>
          </div>

          <div class="bg-white rounded-sunshot shadow-sunshot p-6">
            <div class="text-yellow text-sm mb-3">★★★★★</div>
            <p class="text-tar text-sm leading-6 mb-6">
              I've been using the Hydrating Glow Serum for two weeks and my skin feels softer and looks brighter. It absorbs quickly without feeling sticky. Definitely my new favorite!
            </p>
            <div class="flex items-center gap-3">
              <img src="https://i.pravatar.cc/40?img=2" alt="avatar" class="w-8 h-8 rounded-full" />
              <div class="text-sm text-tar">Sara Amgad</div>
            </div>
          </div>

          <div class="bg-white rounded-sunshot shadow-sunshot p-6">
            <div class="text-yellow text-sm mb-3">★★★★★</div>
            <p class="text-tar text-sm leading-6 mb-6">
              I've been using the Hydrating Glow Serum for two weeks and my skin feels softer and looks brighter. It absorbs quickly without feeling sticky. Definitely my new favorite!
            </p>
            <div class="flex items-center gap-3">
              <img src="https://i.pravatar.cc/40?img=3" alt="avatar" class="w-8 h-8 rounded-full" />
              <div class="text-sm text-tar">Sara Amgad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>
<script setup>
import BaseButton from '../components/BaseButton.vue'
import ProductCard from '../components/ProductCard.vue'
</script>
