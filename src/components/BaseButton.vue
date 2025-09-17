<template>
  <button :class="buttonClasses">
    <slot />
    <img v-if="icon" :src="icon" alt="" :class="['ml-2 w-4 h-4', iconClass]" />
  </button>
  
</template>

<script>
export default {
  name: 'BaseButton',
  props: {
    variant: {
      type: String,
      default: 'primary' // 'primary' | 'secondary'
    },
    icon: {
      type: String,
      default: ''
    },
    iconClass: {
      type: String,
      default: ''
    },
    textClass: {
      type: String,
      default: 'text-sm font-normal'
    }
  },
  computed: {
    buttonClasses() {
      const base = [
        'w-[160px]',
        'h-[45px]',
        'rounded-none',
        'transition',
        'duration-200',
        'ease-out',
        'flex',
        'items-center',
        'justify-center',
        'transform',
        'hover:-translate-y-0.5',
        'hover:shadow-sunshot-lg',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-yellow/60'
      ]
      const variants = this.variant === 'secondary'
        ? ['bg-navy-royal', 'text-white', 'hover:bg-[#0b1342]']
        : ['bg-red-orange', 'text-white', 'hover:bg-[#b5341b]']
      return [...base, this.textClass, ...variants].join(' ')
    }
  }
}
</script>
