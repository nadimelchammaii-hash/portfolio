<template>
  <section id="process" class="app-container section-spacing">
    <SectionHeading
      center
      subtitle="A simple, clear process from first call to launch."
      title="Process is everything"
    />

    <div class="process-steps">
      <ProcessStepCard
        v-for="(step, i) in processSteps"
        :key="step.id"
        v-reveal="i * 90"
        class="process-step"
        :step="step"
        :style="{ '--step-index': i }"
      />
    </div>

    <div v-reveal class="process-promise surface-card">
      <p class="process-promise-title">
        <v-icon icon="mdi-emoticon-happy-outline" size="22" />
        I'm with you at every step
      </p>

      <p class="process-promise-text">Regular updates while I build, and a full handover when it ships.</p>
    </div>
  </section>
</template>

<script lang="ts" setup>
  import ProcessStepCard from '@/components/ui/ProcessStepCard.vue'
  import SectionHeading from '@/components/ui/SectionHeading.vue'
  import { processSteps } from '@/data/process'
</script>

<style scoped>
.process-steps {
  margin-top: 56px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Phones: the steps pin under the nav one after another and stack like a
   deck, each peeking a little lower than the one before it. */
@media (max-width: 599px) {
  .process-step {
    position: sticky;
    top: calc(var(--nav-offset) + var(--step-index) * 14px);
  }
}

@media (min-width: 600px) {
  .process-steps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1145px) {
  .process-steps {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
}

.process-promise {
  max-width: 560px;
  margin: 40px auto 0;
  padding: 24px 28px;
  text-align: center;
}

.process-promise-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1875rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.process-promise-text {
  margin-top: 6px;
  color: rgb(var(--v-theme-onSurfaceVariant));
}
</style>
