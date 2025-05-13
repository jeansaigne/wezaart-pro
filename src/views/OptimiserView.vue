<script setup lang="ts">
import LayoutView from '@/components/LayoutView.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <LayoutView image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/facturation.jpg">
    <h1>optimiser</h1>
    <h2>[DES RESSOURCES HYBRIDES]</h2>

    <section class="content-section">
      <h3>NOUS EXPLOITONS LA TOTALITÉ DES RESSOURCES POSSIBLES POUR MENER À BIEN LES PROJETS</h3>
      <p>
        Nous avons la volonté de mixer les revenus pour faciliter leurs montages,
        trouver une rentabilité tout en respectant les conditions de chacun(e).
        Pour cela nous proposons une méthode souple, adaptable et professionnelle.
        Nous exploitons donc autant des prestations de services, des actions de mécénat et/ou de partenariats privés,
        des soutiens par des subventions publiques de structures ou d’appels à projet, des dons du public,
        des revenus d’exploitation de bar, de snacking, de billetterie,
        de location d’espaces de vente, des soirées privées.
        Vous voulez en savoir plus ? Remplissez le formulaire.
      </p>
    </section>
  </LayoutView>
</template>
