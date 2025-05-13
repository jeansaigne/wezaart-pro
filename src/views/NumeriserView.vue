<script setup lang="ts">
import LayoutView from '@/components/LayoutView.vue'

const content = [
  {
    title: "EXPLOITER DE NOUVEAUX SERVICES SUR WEZAART.FR",
    text: "Nous proposons de coproduire des services innovants et inédits sur le base de la version 3 du site qui sera bientôt en ligne. Sur les services de base que la plate-forme met à disposition gratuitement à l’ensemble des publics, nous facilitons la création de services satellites qui répondent à des idées et à des besoins de projets que vous souhaitez portés.."
  },
  {
    title: "DÉVELOPPEMENT DE SITE VITRINE, APP WEB ET MOBILE",
    text: "Nous mettons à disposition nos ressources humaines, nos expertises et nos infrastructures techniques pour vous proposer de construire vos sites et tout autre projet numérique dédié exclusivement à vos activités culturelles."
  },
  {
    title: "MAINTENANCE ET MAINTIEN D’INSTANCE",
    text: "Nous reprenons vos sites et applications existantes pour vous garantir une stabilité et un entretien de vos services en ligne, des informations que vous diffusez comme des actualités que vous proposez. Nous maintenons par le biais d’un système d’abonnement tout type d’instance, de toute origine de développement."
  },
  {
    title: "CRÉATION D’OUTILS NUMÉRIQUES POUR UNE PERFORMANCE ARTISTIQUE",
    text: "Nous conceptualisons, construisons des applications, des outils pour la bonne tenue de vos performances, expositions ou encore spectacles."
  }
]
</script>

<template>
  <LayoutView image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/img_num.jpg">
    <h1>numériser</h1>
    <h2>[DES PRATIQUES ARTISTIQUES]</h2>

    <section v-for="(item, index) in content" :key="index" class="content-section">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </section>
  </LayoutView>
</template>
