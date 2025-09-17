<template>
  <div class="bg-off-white">
    <!-- Hero -->
    <section class="relative pt-20 pb-0 overflow-hidden">
      <div class="absolute left-0 top-0 w-[900px] h-[650px] transform -translate-x-40 -translate-y-40">
        <img :src="ellipseContact" alt="Abstract shape" class="w-full h-full object-contain" />
      </div>
      <div class="container relative z-10 pb-0 -mt-12 md:-mt-16">
        <div class="grid grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
          <div class="col-span-12 lg:col-span-6 flex flex-col justify-start">
            <h1 class="text-tar font-normal" style="font-size: 64px;">Contact <span class="font-bold">US</span></h1>
            <p class="text-tar/80 text-[16px] mt-4 max-w-xl">We'd love to hear from you! At SunShot Cosmetics</p>
          </div>
          <div class="col-span-12 lg:col-span-6 flex items-start lg:items-center justify-end pr-0 lg:pr-20 -mt-14 lg:mt-0">
            <img :src="contactHero" alt="Contact products" class="max-w-[520px] lg:max-w-[560px] h-auto self-start lg:self-center" />
          </div>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="pt-24 pb-16">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 xl:gap-32">
          <!-- Left Info -->
          <div>
            <h2 class="text-tar text-[42px] font-normal leading-tight mb-6">
              We are always ready to help you and answer your questions
            </h2>
            <p class="text-tar/70 text-[16px] mb-8 max-w-md">We'd love to hear from you! Whether you have a question about our products, need help with your order.</p>
            <div class="grid grid-cols-2 gap-8 mb-8 text-sm">
              <div>
                <div class="text-tar font-bold text-[20px] mb-2">Call Center</div>
                <div class="text-tar/80">012345678</div>
                <div class="text-tar/80">012345678</div>
              </div>
              <div>
                <div class="text-tar font-bold mb-2 text-[20px]">Our Location</div>
                <div class="text-tar/80">123 Beauty</div>
                <div class="text-tar/80">Street, Cairo</div>
              </div>
              <div>
                <div class="text-tar font-bold mb-2 text-[20px]">Email</div>
                <div class="text-tar/80">sunshot@gmail.com</div>
              </div>
              <div>
                <div class="text-tar font-bold mb-2 text-[20px]">Social Media</div>
                <div class="flex gap-4">
                  <a href="#" class="text-tar hover:text-red-orange transition-colors duration-300 w-10 h-10 rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                  <a href="#" class="text-tar hover:text-red-orange transition-colors duration-300 w-10 h-10 rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a href="#" class="text-tar hover:text-red-orange transition-colors duration-300 w-10 h-10 rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                  <a href="#" class="text-tar hover:text-red-orange transition-colors duration-300 w-10 h-10 rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.214-.366a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Form -->
          <div>
            <h3 class="text-tar text-3xl font-normal mb-2">Get in Touch</h3>
            <p class="text-tar/70 text-[16px] mb-6">just want to share your beauty journey, our team is here for you.</p>
            <form class="space-y-5">
              <div>
                <input type="text" placeholder="Fullname" class="w-full bg-transparent border-b border-grey/70 focus:border-tar outline-none py-2 text-sm text-tar" />
              </div>
              <div>
                <input type="email" placeholder="Email" class="w-full bg-transparent border-b border-grey/70 focus:border-tar outline-none py-2 text-sm text-tar" />
              </div>
              <div>
                <input type="text" placeholder="Subject" class="w-full bg-transparent border-b border-grey/70 focus:border-tar outline-none py-2 text-sm text-tar" />
              </div>
              <div>
                <textarea placeholder="Message" rows="3" class="w-full bg-transparent border-b border-grey/70 focus:border-tar outline-none py-2 text-sm text-tar"></textarea>
              </div>
              <BaseButton :icon="rightChevron" iconClass="rotate-180 filter invert brightness-200 opacity-90" textClass="text-[16px] font-normal">Send a Message</BaseButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
// Use URL-based asset resolution like About page
const ellipseContact = new URL('../assets/Ellipse%20contact.svg', import.meta.url).href;
const contactHero = new URL('../assets/contact.svg', import.meta.url).href;
const rightChevron = new URL('../assets/fi_chevron-left.svg', import.meta.url).href;

import BaseButton from '../components/BaseButton.vue';

export default {
  name: 'Contact',
  components: { BaseButton },
  data() {
    return {
      ellipseContact,
      contactHero,
      rightChevron,
    };
  },
}
</script>
