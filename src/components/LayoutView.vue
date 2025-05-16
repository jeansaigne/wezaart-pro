<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps<{
  image: string | string[]
  darkFooter?: boolean
  darkContent?: boolean
  darkNavbar?: boolean
  darkBackground?: boolean
}>()

const fbWhite = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/facebook.png'
const fbBlack = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/facebook_noir.svg'
const igWhite = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/instagram.png'
const igBlack = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/instagram_noir.svg'
const lnWhite = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/linkedin.png'
const lnBlack = 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/linkedin_noir.svg'

const backgroundImage = computed(() => {
  if (typeof props.image === 'string') return props.image
  if (Array.isArray(props.image) && props.image.length > 0) return props.image[0]
  return ''
})

const route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)
const isMobile = ref(false)

const toggleMenu = () => (menuOpen.value = !menuOpen.value)
const closeMenu = () => (menuOpen.value = false)

const isImage = computed(() =>
  typeof props.image === 'string' && props.image.endsWith('.jpg')
)
const isVideo = computed(() =>
  typeof props.image === 'string' && props.image.endsWith('.mp4')
)
const isColumn = computed(() => Array.isArray(props.image))

const isHomepage = computed(() => route.path === '/')

const updateScroll = () => {
  isScrolled.value = window.scrollY > 10
}
const updateWidth = () => {
  isMobile.value = window.innerWidth <= 1024
}

onMounted(() => {
  updateScroll()
  updateWidth()
  window.addEventListener('scroll', updateScroll)
  window.addEventListener('resize', updateWidth)
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('resize', updateWidth)
})
</script>

<template>
  <div class="layout-container" :class="{ dark: darkBackground }">
    <!-- Navbar -->
    <header class="main-nav" :class="{ scrolled: isScrolled, dark: darkNavbar }">
      <div class="nav-content">
        <RouterLink to="/" @click="closeMenu">
          <img
            :src="darkNavbar
              ? 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logo_w_top.png'
              : 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logo_w_pro2_noir.png'"
            alt="Logo"
            class="nav-logo"
          />
        </RouterLink>
        <button class="burger" @click="toggleMenu" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <nav :class="{ 'nav-links': true, open: menuOpen || !isMobile }">
          <RouterLink to="/numeriser" class="rout" :class="{ active: route.path === '/numeriser' }" @click="closeMenu">] NUMÉRISER [</RouterLink>
          <RouterLink to="/accompagner" class="rout" :class="{ active: route.path === '/accompagner' }" @click="closeMenu">] ACCOMPAGNER [</RouterLink>
          <RouterLink to="/concevoir" class="rout" :class="{ active: route.path === '/concevoir' }" @click="closeMenu">] CONCEVOIR [</RouterLink>
          <RouterLink to="/optimiser" class="rout" :class="{ active: route.path === '/optimiser' }" @click="closeMenu">] OPTIMISER [</RouterLink>
          <RouterLink to="/defendre" class="rout" :class="{ active: route.path === '/defendre' }" @click="closeMenu">] DÉFENDRE [</RouterLink>
          <RouterLink to="/onenparle" class="rout" :class="{ active: route.path === '/onenparle' }" @click="closeMenu">] ON EN PARLE [</RouterLink>
          <a href="https://wezaart.fr/home" target="_blank" class="rezo-link" @click="closeMenu">]WEZAARTREZO[</a>
        </nav>
      </div>
    </header>

    <!-- Media à droite -->
    <div v-if="isImage" class="right-image">
      <img :src="image as string" alt="Image" />
    </div>
    <div v-else-if="isColumn" class="right-image-column">
      <img v-for="(src, i) in image as string[]" :key="i" :src="src" alt="Image" />
    </div>
    <div v-else-if="isVideo" class="right-video" :class="{ 'show-on-mobile': isHomepage && isMobile }">
    <video autoplay muted loop playsinline>
        <source :src="image as string" type="video/mp4" />
      </video>
    </div>

    <!-- Overlay mobile -->
    <div
      v-if="isMobile && (isImage || isColumn)"
      class="overlay-background"
      :style="{ backgroundImage: 'url(' + backgroundImage + ')' }"
    ></div>

    <!-- Contenu -->
    <main class="content" :class="{ dark: darkContent }">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="page-footer" :class="{ dark: darkFooter }">
      <div class="footer-block">
        <div class="footer-left-group">
          <img
            :src="darkFooter
              ? 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartProBlanc.png'
              : 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartPro.png'"
            alt="Logo Wezaart Pro"
            class="logo-mini"
          />
          <a href="#" class="footer-social"><img :src="darkFooter ? fbWhite : fbBlack" alt="Facebook" /></a>
          <a href="#" class="footer-social"><img :src="darkFooter ? igWhite : igBlack" alt="Instagram" /></a>
          <a href="#" class="footer-social"><img :src="darkFooter ? lnWhite : lnBlack" alt="LinkedIn" /></a>
        </div>
        <div class="footer-right-group">
          <img
            :src="darkFooter
              ? 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartFMRBlanc.png'
              : 'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartFMR.png'"
            alt="Logo FMR"
            class="logo-mini"
          />
          <a href="#" class="footer-social"><img :src="darkFooter ? fbWhite : fbBlack" alt="Facebook" /></a>
          <a href="#" class="footer-social"><img :src="darkFooter ? igWhite : igBlack" alt="Instagram" /></a>
        </div>
      </div>
    </footer>
  </div>
</template>
