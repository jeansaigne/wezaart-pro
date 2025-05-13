<script setup lang="ts">
import LayoutView from '@/components/LayoutView.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)



const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const content = [
  {
    title: "PRÉSENCE DE LA CRÉATION À LA DIFFUSION EN OPÉRATION OU EN SUIVI PERMANENT",
    text: "Nous proposons un ensemble de services pour accompagner les développements de vos projets artistiques en manageant votre processus artistique. Nous intervenons au moment et/ou à l’endroit qui vous semble le plus approprié en fonction de la maturité et l’avancement de vos projets."
  },
  {
    title: "PORTAGE DE PROJET",
    text: "Nous portons des projets en lieu et place d’une structure que vous seriez contraints de créer ou de faire évoluer. Nous mettons donc à contribution la structure Wezaart (SAS de capital de 113 K€ de capital) ou encore l’association marraine SKAK pour mener à bien vos projets."
  },
  {
    title: "GESTION D’ACTION DE MÉCÉNAT ET DE FINANCEMENT",
    text: "Nous facilitons les montages financiers de projets en exploitant les potentialités des financements privés et des avantages fiscaux qu’ils peuvent représenter. Nous sourçons donc autant de projets artistiques que de structures qui souhaitent les aider et profiter de leur aura et valeur pour communiquer auprès de leurs publics comme de leurs équipes."
  },
  {
    title: "CAMPAGNE DE COMMUNICATION",
    text: "Nous regroupons une multitude de services de communication (conseil stratégique, graphisme, écriture, animation réseaux sociaux, etc...) sous forme de package sur mesure qui répondent à vos besoins. Nous les déterminons ensemble et adaptons un budget. Nous opérons un suivi permanent de la bonne tenue des engagements et ré-adaptons systématiquement en fonction des résultats."
  },
  {
    title: "GOODIES",
    text: "Nous exploitons le réseau que nous utilisons pour nos propres goodies pour proposer des réflexions, des conceptualisations, des mises en relations et la gestion de leurs ventes potentielles sur wezaart.fr"
  }
]
</script>

<template>
  <LayoutView image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/image_accompagner.jpg">
    <h1>accompagner</h1>
    <h2>[DES PROJETS ARTISTIQUES]</h2>

    <section v-for="(item, index) in content" :key="index" class="content-section">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </section>
  </LayoutView>
</template>
