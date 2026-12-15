<template>
  <section id="home" class="hero">
    <div aria-hidden="true" class="hero-glow" />

    <HeroVisual />

    <div class="app-container hero-content">
      <div v-reveal class="availability-badge">
        <span class="pulse-dot" />
        {{ profile.availabilityBadge }}
      </div>

      <h1 v-reveal="80" class="hero-headline">
        {{ profile.heroHeadline }}
        <span class="hero-accent">{{ profile.heroHeadlineAccent }}</span>
      </h1>

      <p v-reveal="160" class="hero-subtext">
        {{ profile.heroSubtext }}
      </p>

      <div v-reveal="240" class="hero-actions">
        <PillButton href="#contact" icon="mdi-arrow-top-right" variant="solid">Start your project</PillButton>
        <PillButton class="hero-secondary-action" href="#projects" icon="mdi-arrow-down">See live projects</PillButton>
      </div>
    </div>

    <div aria-hidden="true" class="hero-wordmark giant-wordmark">nadim<span class="hero-wordmark-dot">.</span>dev</div>
  </section>
</template>

<script lang="ts" setup>
  import { defineAsyncComponent } from 'vue'
  import PillButton from '@/components/ui/PillButton.vue'
  import { profile } from '@/data/profile'

  // Three.js is a heavy dependency (~230KB gzipped): code-splitting it out of
  // the main bundle lets the hero text paint first, and the 3D shape fades in
  // once its chunk arrives.
  const HeroVisual = defineAsyncComponent(() => import('@/components/ui/HeroVisual.vue'))
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-top: var(--nav-offset);
  overflow: hidden;
  isolation: isolate;
}

/* Warm studio-light backdrop: two soft accent glows fading down into the
   page background, so the hero melts into the next section. */
.hero-glow {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(60% 70% at 72% 18%, rgba(var(--v-theme-primary), 0.5), transparent 70%),
    radial-gradient(45% 55% at 12% 0%, rgba(var(--v-theme-primary), 0.22), transparent 70%),
    linear-gradient(180deg, transparent 55%, rgb(var(--v-theme-background)) 100%);
}

.hero-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding-block: 24px;
}

.hero-headline {
  margin-top: 24px;
  max-width: 34rem;
  font-weight: 700;
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  line-height: 1.12;
  letter-spacing: -0.04em;
  color: rgb(var(--v-theme-onBackground));
}

.hero-accent {
  color: rgb(var(--v-theme-primary));
}

.hero-subtext {
  margin-top: 16px;
  max-width: 30rem;
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.5;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.hero-wordmark {
  position: relative;
  /* Also capped by viewport height so the wordmark stays in the first
     screen on short laptop displays. */
  font-size: min(19vw, 30svh, 290px);
  text-align: center;
  color: rgb(var(--v-theme-onBackground));
  /* Let the baseline sit on the bottom edge like a footer signature. */
  margin-bottom: -0.04em;
  pointer-events: none;
}

.hero-wordmark-dot {
  color: rgb(var(--v-theme-primary));
}

/* Phones: the copy starts right under the nav (badge first) with one call to
   action; the 3D shape fills the space below it, down to the wordmark. */
@media (max-width: 599px) {
  .hero-content {
    flex: 0 0 auto;
    justify-content: flex-start;
    padding-block: 20px 0;
  }

  .hero-wordmark {
    order: 2;
  }

  .hero-headline {
    margin-top: 18px;
    font-size: 1.625rem;
    line-height: 1.2;
    letter-spacing: -0.035em;
  }

  .hero-subtext {
    margin-top: 10px;
    font-size: 0.9375rem;
  }

  .hero-actions {
    margin-top: 22px;
  }

  .hero-secondary-action {
    display: none;
  }
}
</style>
