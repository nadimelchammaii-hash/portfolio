<template>
  <article class="service-card surface-card">
    <div class="service-header">
      <span class="service-icon">
        <v-icon :icon="service.icon" size="20" />
      </span>

      <h3 class="service-title">{{ service.title }}</h3>
    </div>

    <p class="service-description">{{ service.description }}</p>
    <p class="service-deliverable">{{ service.deliverable }}</p>
  </article>
</template>

<script lang="ts" setup>
  import type { ServiceItem } from '@/types/content'

  defineProps<{
    service: ServiceItem
  }>()
</script>

<style scoped>
.service-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
}

.service-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.service-icon {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  color: rgb(var(--v-theme-onSurface));
  background-color: rgba(var(--v-theme-onSurface), 0.06);
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
}

.service-title {
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.03em;
}

.service-description {
  margin-top: 18px;
  font-size: 1rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.service-deliverable {
  margin-top: auto;
  padding-top: 18px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(var(--v-theme-onSurface), 0.5);
}

@media (max-width: 599px) {
  .service-card {
    padding: 22px;
  }

  .service-title {
    font-size: 1.0625rem;
  }

  .service-description {
    margin-top: 14px;
    font-size: 0.9375rem;
  }
}
</style>
