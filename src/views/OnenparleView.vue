<script setup lang="ts">
import LayoutView from '@/components/LayoutView.vue'
import { ref } from 'vue'

const message = ref('')

const envoyerParMail = () => {
  const mail = 'gary.lomprez@wezaart.fr'
  const subject = encodeURIComponent("Prise de contact via Wezaart pro")
  const body = encodeURIComponent(message.value.trim())

  if (body) {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${mail}&su=${subject}&body=${body}`,
      '_blank'
    )
  } else {
    alert("Veuillez écrire un message avant d'envoyer.")
  }
}
</script>

<template>
  <LayoutView image="https://assets-wezaart-pro.s3.eu-west-1.amazonaws.com/image/cotacte.jpg">
    <h1>on en parle</h1>
    <h2>[PRENONS CONTACT]</h2>

    <section class="content-section">
      <h3>
        Vous avez un lieu, un projet, un besoin, une volonté de soutenir nos projets ?
        Dites-nous en plus.
      </h3>

      <p>
        Nous pourrons plus facilement préparer notre premier contact, en commençant à mobiliser nos ressources.
        Au plaisir de nos échanges.
      </p>

      <div class="formulaire-contact">
        <div class="form-group">
          <label for="message">Votre message</label>
          <textarea
            id="message"
            v-model="message"
            rows="10"
            placeholder="Écrivez librement votre message ici..."
            style="width: 100%; padding: 1rem; font-size: 1rem; resize: vertical;"
          ></textarea>
        </div>
        <div class="form-button">
          <button @click="envoyerParMail">Envoyer</button>
        </div>
      </div>
    </section>
  </LayoutView>
</template>
