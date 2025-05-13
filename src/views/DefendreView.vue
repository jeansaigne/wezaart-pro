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
  <LayoutView image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/numerique.jpg">
    <h1>défendre</h1>
    <h2>[DES ENGAGEMENTS IMPACTANTS]</h2>

    <section class="content-section">
      <h3>NOUS DÉFENDONS DES VALEURS FORTES QUI SONT PARTAGÉES PAR L'ENSEMBLE DE NOS PARTIES PRENANTES</h3>
      <p>
        Dès la création de la structure nous avons immédiatement déterminés des engagements qui s’inscrivent pleinement
        dans les principes de L’ESS et de ses composantes.
      </p>
    </section>

    <section class="content-section">
      <p>
        <strong>LE QUOI</strong> – Nous entreprenons pour répondre à ces trois missions : Faciliter l’expression artistique de tous les projets, de tous les artistes, à tous les niveaux. Les rendre accessible par le plus grand nombre par des moyens physique et numériques les plus simples, les plus originaux, les plus qualitatifs. En décloisonnant les pratiques et en facilitant les collaborations transverses.
      </p>
    </section>

    <section class="content-section">
      <p>
        <strong>LE POURQUOI</strong> – Nous développons ces missions car nos visions viennent de notre admiration de la force que dégage la capacité de création artistique, de la puissance fraternelle et conviviale que génère la rencontre d’une oeuvre à son public et enfin par notre soif de concevoir des projets originaux, singuliers sans aucune limite qui respectent des méthodes professionnelles.
      </p>
    </section>

    <section class="content-section">
      <p>
        <strong>LE COMMENT</strong> – Nous menons à bien ces missions en respectant ces valeurs : Respect, transparence, engagement, humilité, ambition et innovation.
      </p>
    </section>
  </LayoutView>
</template>
