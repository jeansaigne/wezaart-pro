<template>
  <Layout :image="images">
    <h1>concevoir</h1>
    <h2>[DES ÉVÈNEMENTS ARTISTIQUES]</h2>

    <section class="content-section">
      <h3>EVÉNEMENTS FMR</h3>
      <p>Nous imaginons, co-installons et co-gérons des évènements qui nous sont commandés par un partenaire public ou privé, qui souhaite mettre en avant le contenu, le type
        et la forme de nos propositions, que nous vous présentons brièvement ci-contre</p>
      <div class="pdf-buttons">
        <a href="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/Pdf/enfance.pdf" target="_blank">L'enfance de l'art</a>
        <a href="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/Pdf/Le_sport_et_la_culture_autrement.pdf" target="_blank">Sport et culture</a>
        <a href="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/Pdf/theatre.pdf" target="_blank">Théâtre dans la ville</a>
        <a href="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/Pdf/Les_quartiers_montent_a_la_ville_version_chartee.pdf" target="_blank">Les quartiers montent à la ville</a>
      </div>
    </section>

    <section class="content-section" v-for="(item, index) in content" :key="index">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </section>
  </Layout>
</template>

<script setup lang="ts">
import Layout from '@/components/LayoutView.vue'

const images = [
  'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/ephemere11-1.jpg',
  'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/img_chauf.jpg',
  'https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/420FMR.JPG',
]


const content = [
  {
    title: "INSTALLATIONS FMR",
    text: "Nous concevons, installons, gérons une programmation ambitieuse dans tous types de bâtiments, de lieux insolites qui offrent aux artistes un nouvel espace d’expression artistique et au public une nouvelle façon de profiter des œuvres. Le principe reste le même : une programmation pluridisciplinaire, la mise en place d’un bar et d’une petite restauration, une implication locale des acteurs, une mixité des publics, une convivialité garantie..."
  },
  {
    title: "GESTION DE LIEUX / GESTION D’ÉVÈNEMENTS SPÉCIFIQUES",
    text: "Nous proposons de gérer un lieu en répondant au cahier des charges que les propriétaires émettent. Nous nous adaptons et répondons à toutes formes de contraintes,nous construisons un prévisionnel réaliste, solide et ambitieux, nous restons force de proposition, d’idée de programmation et d’animation."
  },
  {
    title: "INSTALLATION ULTRA FMR / FMR WEEK",
    text: "Nous nous reposons sur le concept FMR et nos expertises pour proposer une version plus courte d’occupation d’un lieu."
  },
  {
    title: "SOIRÉE(S) / NUIT(S) / FESTIVAL FMR",
    text: "Nous programmons un évènement sur une ou plusieurs soirées ou un week- end, sur un lieu à fort potentiel permettant de proposer une programmation ambitieuse susceptible de mobiliser un public en masse et de rentabiliser les coûts d’installation. Le mélange des styles et des disciplines reste une priorité."
  }
]
</script>
