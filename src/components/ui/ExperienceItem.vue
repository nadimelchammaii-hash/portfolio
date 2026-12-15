<template>
  <article class="experience-item surface-card">
    <div class="experience-meta">
      <span class="tag-pill experience-period">
        <span v-if="entry.current" class="pulse-dot" />
        {{ entry.period }}
      </span>
    </div>

    <div class="experience-body">
      <h3 class="experience-role">{{ entry.role }}</h3>
      <p class="experience-company">{{ entry.company }}</p>
      <p class="experience-description">{{ entry.description }}</p>

      <div class="experience-tech">
        <span v-for="tech in entry.tech" :key="tech" class="tag-pill">{{ tech }}</span>
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
  import type { ExperienceEntry } from '@/types/content'

  defineProps<{
    entry: ExperienceEntry
  }>()
</script>

<style scoped>
.experience-item {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 28px;
}

/* Desktop: period on the left like a timeline label, details on the right. */
@media (min-width: 840px) {
  .experience-item {
    flex-direction: row;
    gap: 40px;
    padding: 36px;
  }

  .experience-meta {
    flex: 0 0 220px;
  }
}

.experience-period {
  color: rgb(var(--v-theme-onSurface));
}

.experience-body {
  flex: 1;
  min-width: 0;
}

.experience-role {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.04em;
}

.experience-company {
  margin-top: 4px;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
}

.experience-description {
  margin-top: 14px;
  max-width: 46rem;
  line-height: 1.6;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.experience-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

@media (max-width: 599px) {
  .experience-role {
    font-size: 1.25rem;
  }
}
</style>
