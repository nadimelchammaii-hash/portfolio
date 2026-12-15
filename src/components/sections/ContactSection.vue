<template>
  <section id="contact" class="app-container section-spacing contact-section">
    <div v-reveal class="availability-badge contact-badge">
      <span class="pulse-dot" />
      {{ profile.availabilityBadge }}
    </div>

    <h2 v-reveal="80" class="contact-heading display-heading">Let's build something<span class="text-primary">.</span></h2>

    <p v-reveal="160" class="contact-intro">
      Tell me what you need. I reply within 24 hours.
    </p>

    <div v-reveal="220" class="contact-actions">
      <PillButton external :href="whatsappUrl()" icon="mdi-whatsapp" variant="solid">Chat on WhatsApp</PillButton>
      <PillButton external :href="`mailto:${profile.email}`" icon="mdi-email-outline">Email me</PillButton>
      <PillButton external :href="UPWORK_URL" icon="mdi-briefcase-outline">Hire me on Upwork</PillButton>
    </div>

    <v-form ref="formRef" v-reveal="280" class="contact-form surface-card" @submit.prevent="send('whatsapp')">
      <div class="contact-field">
        <label class="contact-label" for="contact-name">Name</label>

        <v-text-field
          id="contact-name"
          v-model="name"
          density="comfortable"
          placeholder="Enter your name"
          :rules="nameRules"
          variant="outlined"
        />
      </div>

      <div class="contact-field">
        <label class="contact-label" for="contact-email">Email</label>

        <v-text-field
          id="contact-email"
          v-model="email"
          density="comfortable"
          placeholder="Enter your email"
          :rules="emailRules"
          type="email"
          variant="outlined"
        />
      </div>

      <div class="contact-field">
        <label class="contact-label" for="contact-message">Message</label>

        <v-textarea
          id="contact-message"
          v-model="message"
          density="comfortable"
          placeholder="How can I help?"
          rows="4"
          :rules="messageRules"
          variant="outlined"
        />
      </div>

      <div class="contact-submit-row">
        <v-btn
          class="contact-submit"
          color="primaryContainer"
          rounded="pill"
          size="x-large"
          type="submit"
        >
          <v-icon icon="mdi-whatsapp" start />
          Send on WhatsApp
        </v-btn>

        <v-btn
          class="contact-submit"
          rounded="pill"
          size="x-large"
          variant="outlined"
          @click="send('email')"
        >
          <v-icon icon="mdi-email-outline" start />
          Send by email
        </v-btn>
      </div>

      <p class="contact-form-note">
        Opens WhatsApp or your email app in a new tab with this message pre-filled. Nothing is sent from this page directly.
      </p>
    </v-form>

  </section>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import PillButton from '@/components/ui/PillButton.vue'
  import { profile, UPWORK_URL, whatsappUrl } from '@/data/profile'

  const formRef = ref()
  const name = ref('')
  const email = ref('')
  const message = ref('')

  const nameRules = [(v: string) => !!v || 'Name is required']
  const emailRules = [
    (v: string) => !!v || 'Email is required',
    (v: string) => /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(v) || 'Enter a valid email',
  ]
  const messageRules = [(v: string) => !!v || 'Message is required']

  async function send (channel: 'whatsapp' | 'email') {
    const { valid } = await formRef.value.validate()
    if (!valid) {
      return
    }

    const signature = `${name.value} (${email.value})`
    const url = channel === 'whatsapp'
      ? whatsappUrl(`Hi Nadim, ${message.value}\n\n${signature}`)
      : `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio contact from ${name.value}`)}&body=${encodeURIComponent(`${message.value}\n\n${signature}`)}`

    // New tab, so the portfolio stays open behind it.
    window.open(url, '_blank', 'noopener')
  }
</script>

<style scoped>
.contact-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.contact-heading {
  margin-top: 28px;
  max-width: 14ch;
  font-size: clamp(2.5rem, 9vw, 7rem);
}

.contact-intro {
  margin-top: 20px;
  font-size: clamp(1.0625rem, 1.6vw, 1.25rem);
  font-weight: 500;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

/* Phones: one column of equal-width buttons instead of a ragged wrap. */
@media (max-width: 599px) {
  .contact-actions {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    max-width: 320px;
  }

  .contact-actions > * {
    justify-content: space-between;
  }
}

.contact-form {
  width: 100%;
  max-width: 40rem;
  margin-top: 64px;
  padding: 32px;
  text-align: left;
  border-radius: 24px;
}

@media (max-width: 599px) {
  .contact-form {
    padding: 22px;
  }
}

.contact-field {
  margin-bottom: 8px;
}

.contact-label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgb(var(--v-theme-onSurface));
}

.contact-form :deep(.v-field) {
  border-radius: 14px;
}

.contact-submit-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 8px;
}

@media (min-width: 600px) {
  .contact-submit-row {
    grid-template-columns: 1fr 1fr;
  }
}

.contact-submit {
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: none;
}

.contact-form-note {
  margin-top: 14px;
  font-size: 0.8125rem;
  text-align: center;
  color: rgba(var(--v-theme-onSurface), 0.5);
}
</style>
