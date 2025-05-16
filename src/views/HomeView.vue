<template>
  <LayoutView
    image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/video/homepage.mp4"
    :dark-footer="true"
    :dark-content="true"
    :dark-navbar="true"
    :darkBackground="true"
  >
    <div class="home-content">
      <h4 class="welcome">BIENVENUE CHEZ</h4>

      <div class="image-container">
        <img
          src="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/logo_w_pro1_transparent.png"
          alt="logo"
        />
      </div>

      <p class="intro">VERS UNE CONNEXION DU PUBLIC AU MONDE CULTUREL</p>

      <p>
        Né en 2013 d'un projet de start up dédié au monde de la culture,
        Wezaart devient en 2022 une structure de développement de projets
        artistiques et numériques avec différents champs d’intervention.
      </p>

      <p>
        Wezaart Pro propose un ensemble de services d’accompagnement dédiés aux
        artistes, des propositions d’occupation artistique éphémère et
        pluridisciplinaire dans tout type de lieu en gestion transitoire, des
        aides à la gestion de projets culturels, le développement de services
        numériques et le montage de solutions numériques innovantes dédiées à
        la culture.
      </p>

      <p>
        Nous vous invitons à découvrir nos métiers sous ces trois grandes
        missions : Numériser, Accompagner, Concevoir...<br />
        On se rencontre ? Envoyez-nous vos infos
        <RouterLink to="/onenparle" class="form">ici</RouterLink>.
      </p>
    </div>
  </LayoutView>
</template>

<script setup lang="ts">
import LayoutView from '@/components/LayoutView.vue'
</script>

<style scoped>
.home-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 580px;
  width: 100%;
  gap: 1rem;
  margin: 0 auto;
  text-align: justify;
}

.welcome {
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
}

.image-container img {
  width: 15rem;
  max-width: 100%;
}

.intro {
  font-weight: bold;
  text-transform: uppercase;
  text-align: center;
}

.form {
  color: #ffd700;
  text-decoration: none;
}
.form:hover {
  text-decoration: underline;
}
</style>
