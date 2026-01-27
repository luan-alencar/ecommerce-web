<script setup>
import ThemeDefault from './components/ThemeDefault.vue'

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Um doce Sonho'
const description = 'A production-ready starter template powered by Nuxt UI. Build beautiful, accessible, and performant applications in minutes, not hours.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink
          to="/"
          class="text-xl font-bold"
        >
          <NavbarComponent />
        </NuxtLink>
      </template>

      <template #center>
        <UNavigationMenu :items="items" />
      </template>

      <template #right>
        <!-- <UButton icon="i-lucide-shopping-cart" /> -->
        <!-- <UButton icon="i-lucide-user" variant="ghost" /> -->
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <!-- <USeparator icon="i-simple-icons-nuxtdotjs" /> -->

    <UFooter>
      <!-- <template #brand>
        <span class="font-semibold">Um Doce Sonho</span>
      </template> -->

      <template #bottom>
        <span class="text-sm text-muted">
          <FooterDefault />
        </span>
      </template>
    </UFooter>
  </UApp>
</template>
