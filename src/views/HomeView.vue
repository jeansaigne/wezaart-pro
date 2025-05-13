<template>
  <!-- Vidéo mobile -->
  <div class="mobile-video" v-if="isMobile">
    <video autoplay muted loop playsinline>
      <source src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/video/homepage.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="home-wrapper">
    <!-- NAVBAR -->
    <header class="navbar">
      <div class="nav-left">
        <img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logo_w_top.png" alt="logo" />
      </div>
      <div class="burger" @click="toggleMenu" v-if="isMobile">☰</div>
      <nav :class="{ 'nav-center': true, open: menuOpen || !isMobile }">
        <RouterLink to="/numeriser" @click="closeMenu">] NUMÉRISER [</RouterLink>
        <RouterLink to="/accompagner" @click="closeMenu">] ACCOMPAGNER [</RouterLink>
        <RouterLink to="/concevoir">] CONCEVOIR [</RouterLink>
        <RouterLink to="/optimiser">] OPTIMISER [</RouterLink>
        <RouterLink to="/defendre">] DÉFENDRE [</RouterLink>
        <RouterLink to="/onenparle">] ON EN PARLE [</RouterLink>
        <a href="https://wezaart.fr/home" target="_blank" class="rezo-link">]WEZAARTREZO[</a>
      </nav>
    </header>

    <!-- CONTENU -->
    <div class="container">
      <div class="left" :class="{ overlay: isMobile }">
        <div class="left-content">
          <main>
            <h4 class="welcome">BIENVENUE CHEZ</h4>
            <div class="image-container">
              <img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logo_w_pro1_transparent.png" alt="logo" />
            </div>
            <p class="intro">VERS UNE CONNEXION DU PUBLIC AU MONDE CULTUREL</p>
            <p>Né en 2013 d'un projet de start up dédié au monde de la culture,
              Wezaart devient en 2022 une structure de développement de projets artistiques et numériques avec différents champs d’intervention.</p>
            <p>Wezaart Pro propose un ensemble de services d’accompagnement dédiés aux artistes, des propositions d’occupation artistique éphémère et pluridisciplinaire dans tout type de lieu en gestion transitoire,
              des aides à la gestion de projets culturels, le développement de services numériques et le montage de solutions numériques innovantes dédiées à la culture.</p>
            <p>Nous vous invitons à découvrir nos métiers sous ces trois grandes missions : Numériser, Accompagner, Concevoir...
              <br />On se rencontre ? Envoyez-nous vos infos <RouterLink to="/onenparle" class="form">ici</RouterLink>.
            </p>
          </main>

          <!-- FOOTER -->
          <footer class="footer">
            <div class="footer-block">
              <div class="footer-left-group">
                <img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartProBlanc.png" alt="Logo Wezaart Pro" class="logo-mini" />
                <a href="#" class="footer-social"><img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/facebook.png" alt="Facebook" /></a>
                <a href="#" class="footer-social"><img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/instagram.png" alt="Instagram" /></a>
                <a href="#" class="footer-social"><img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/linkedin.png" alt="LinkedIn" /></a>
              </div>
              <div class="footer-right-group">
                <img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logoWezaartFMRBlanc.png" alt="Logo FMR" class="logo-mini" />
                <a href="#" class="footer-social"><img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/facebook.png" alt="Facebook" /></a>
                <a href="#" class="footer-social"><img src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/instagram.png" alt="Instagram" /></a>
              </div>
            </div>
          </footer>
        </div>
      </div>

      <div class="right" v-if="!isMobile">
        <video autoplay muted loop playsinline class="video">
          <source src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/video/homepage.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
const isMobile = ref(false)
const menuOpen = ref(false)
const checkScreen = () => { isMobile.value = window.innerWidth <= 768 }
const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const closeMenu = () => { if (isMobile.value) menuOpen.value = false }
onMounted(() => { checkScreen(); window.addEventListener('resize', checkScreen) })
</script>

<style scoped>
.container {
  position: relative;
  display: flex;
  height: 100vh;
  overflow: hidden;
  font-family: 'Arial', sans-serif;
}
.home-wrapper {
  position: relative;
  width: 100vw;
  height: 100%;
  overflow-x: hidden;
  background-color: black;
}
.navbar {
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  padding: 1rem 1.5rem 0.5rem;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: white;
  font-size: 0.85rem;
  min-height: 4rem;
  background: rgba(0, 0, 0, 0.9);
}
.nav-left img {
  height: 3rem;
  margin-top: 0.2rem;
}
.burger {
  display: none;
  font-size: 2rem;
  cursor: pointer;
  color: white;
}
.nav-center {
  display: flex;
  gap: 5rem;
  flex: 1;
  justify-content: center;
  flex-wrap: wrap;
}
.nav-center a,
.rezo-link {
  color: white;
  text-decoration: none;
  font-weight: bold;
}
.nav-center a:hover,
.rezo-link:hover {
  color: #ffd700;
  text-decoration: underline;
}
.left {
  width: 50%;
  background: #000;
  color: white;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 5rem 1rem 2rem;
  text-align: center;
  z-index: 1;
}
.left.overlay {
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}
.left-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  width: 100%;
}
main {
  width: 100%;
  max-width: 580px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.image-container img {
  width: 15rem;
  max-width: 100%;
}
p {
  font-size: 0.85rem;
  line-height: 1.6;
  text-align: justify;
}
p.intro {
  font-weight: bold;
  text-transform: uppercase;
}
.form {
  color: #ffd700;
  text-decoration: none;
}
.form:hover {
  text-decoration: underline;
}
.right {
  width: 50%;
  height: 100%;
  overflow: hidden;
}
.video,
.mobile-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1);
}
.mobile-video {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  pointer-events: none;
}
/* FOOTER */
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 50%;
  background: black;
  padding: 0.4rem 1rem;
  display: flex;
  justify-content: center;
  z-index: 99;
}
.footer-block {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-left-group,
.footer-right-group {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.footer-social img {
  height: 1rem;
  filter: brightness(1.2);
}
.logo-mini {
  height: 2.5rem;
  object-fit: contain;
}
@media (max-width: 768px) {
  .container {
    position: relative;
    flex-direction: column;
    height: auto;
  }
  .left {
    width: 100%;
    padding: 6rem 1rem 2rem;
  }
  .right {
    display: none;
  }
  .burger {
    display: block;
  }
  .nav-center {
    display: none;
    flex-direction: column;
    align-items: center;
    background: rgba(0, 0, 0, 0.92);
    position: absolute;
    top: 4.5rem;
    left: 0;
    width: 100%;
    padding: 0.2rem 0;
    z-index: 9;
  }
  .nav-center.open {
    display: flex;
    gap: 0.3rem;
  }
  .nav-center a {
    padding: 0.1rem 0;
    font-size: 0.7rem;
  }
  .footer {
    position: static;
    width: 100%;
    padding: 1.5rem 1rem;
    flex-direction: column;
    gap: 1rem;
  }
  .footer-block {
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }
  .footer-social img {
    height: 1.2rem;
  }
  .logo-mini {
    height: 2.5rem;
  }
}
</style>
