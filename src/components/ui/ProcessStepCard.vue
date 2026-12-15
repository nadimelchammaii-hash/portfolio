<template>
  <article class="process-step surface-card">
    <v-icon class="process-step-icon" :icon="step.icon" size="26" />
    <h3 class="process-step-title">{{ step.title }}</h3>
    <p class="process-step-description">{{ step.description }}</p>

    <div class="process-step-footer">
      <span class="tag-pill">Step {{ step.step }}</span>
    </div>
  </article>
</template>

<script lang="ts" setup>
  import type { ProcessStep } from '@/types/content'

  defineProps<{
    step: ProcessStep
  }>()
</script>

<style scoped>
.process-step {
  display: flex;
  flex-direction: column;
  padding: 28px;
}

.process-step-icon {
  color: rgb(var(--v-theme-onSurface));
}

.process-step-title {
  margin-top: 28px;
  font-size: 1.1875rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.process-step-description {
  margin-top: 10px;
  font-size: 0.9875rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.process-step-footer {
  margin-top: auto;
  padding-top: 24px;
}

.process-step-footer::before {
  content: '';
  display: block;
  height: 1px;
  margin-bottom: 20px;
  background-color: rgba(var(--v-theme-onSurface), 0.08);
}
</style>
