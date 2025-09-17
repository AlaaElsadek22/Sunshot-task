<template>
  <div class="bg-off-white">
    <!-- Hero / Intro -->
    <section class="relative pt-8 pb-0 overflow-hidden">
      <!-- Left Ellipse -->
      <div class="absolute left-0 top-0 w-[900px] h-[650px] transform -translate-x-40 -translate-y-36">
        <img :src="aboutEllipse" alt="About page ellipse" class="w-full h-full object-contain" />
      </div>

      <div class="container relative z-10 pb-0 -mt-28 md:-mt-32">
        <div class="grid grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
          <div class="col-span-12 lg:col-span-6 flex flex-col justify-start">
            <h1 class="text-tar font-normal" style="font-size: 64px;">About <span class="font-bold">US</span></h1>
            <p class="text-tar/80 text-[16px] mt-4 max-w-xl">
              At SunShot Cosmetics, we believe beauty shines brightest under the light of confidence. Inspired by the warmth of the sun and the energy it brings, we set out to create cosmetics that give you a healthy, radiant glow every day.
            </p>
          </div>
          <div class="col-span-12 lg:col-span-6 flex items-start lg:items-center justify-end pr-0 lg:pr-20 -mt-14 lg:mt-0">
            <img :src="aboutHero" alt="About products" class="max-w-[520px] lg:max-w-[560px] h-auto self-start lg:self-center" />
          </div>
        </div>
      </div>
    </section>

    <!-- Content Blocks -->
    <section class="py-6 lg:py-8">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-8">
          <img src="/src/assets/Frame 60-1.png" alt="Skin closeup" class="w-full h-auto shadow-sunshot" />
          <div>
            <h2 class="text-tar text-5xl font-normal leading-snug mb-4">Ultimate Face <br></br> Palette</h2>
            <p class="text-tar/80 text-[16px] mb-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ind.</p>
            <BaseButton :icon="rightChevron" iconClass="rotate-180 filter invert brightness-200 opacity-90" textClass="text-[16px] font-normal">See More</BaseButton>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="text-tar text-5xl font-normal leading-snug mb-4">Ultimate Face <br></br> Palette</h2>
            <p class="text-tar/80 text-[16px] mb-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ind.</p>
            <BaseButton :icon="rightChevron" iconClass="rotate-180 filter invert brightness-200 opacity-90" textClass="text-[16px] font-normal">See More</BaseButton>
          </div>
          <img src="/src/assets/Frame 60.png" alt="Bottles" class="w-full h-auto shadow-sunshot" />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
// Use URL-based asset resolution to avoid alias issues and handle spaces in filenames
const aboutEllipse = new URL('../assets/about%20Ellipse%201.svg', import.meta.url).href;
const aboutHero = new URL('../assets/about%202.svg', import.meta.url).href;
const rightChevron = new URL('../assets/fi_chevron-left.svg', import.meta.url).href;

import BaseButton from '../components/BaseButton.vue';

export default {
  name: 'About',
  components: { BaseButton },
  data() {
    return {
      aboutEllipse,
      aboutHero,
      rightChevron,
    };
  },
};
</script>



