<template>
  <div class="section-heading" :class="{ 'section-heading--center': center }">
    <div v-reveal class="section-heading-text">
      <h2 class="section-heading-title display-heading">{{ title }}</h2>
      <p v-if="subtitle" class="section-heading-subtitle">{{ subtitle }}</p>
    </div>

    <div v-if="$slots.action" v-reveal="120" class="section-heading-action">
      <slot name="action" />
    </div>
  </div>
</template>

<script lang="ts" setup>
  /**
   * Big, heavy section title. Left-aligned with an optional action (e.g. a
   * pill button) pushed to the right, or centered with an optional subtitle.
   */
  defineProps<{
    title: string
    subtitle?: string
    center?: boolean
  }>()
</script>

<style scoped>
.section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}

.section-heading--center {
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.section-heading-title {
  font-size: clamp(1.875rem, 5.2vw, 4rem);
}

.section-heading-subtitle {
  margin-top: 16px;
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  color: rgb(var(--v-theme-onSurfaceVariant));
}
</style>
