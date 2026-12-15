<template>
  <article class="education-card surface-card">
    <span class="education-icon">
      <v-icon icon="mdi-school-outline" size="20" />
    </span>

    <div>
      <h3 class="education-degree">{{ entry.degree }}</h3>
      <p class="education-institution">{{ entry.institution }}</p>

      <p class="education-period">
        {{ entry.period }}<template v-if="entry.gpa"> · GPA {{ entry.gpa }}</template>
      </p>
    </div>
  </article>
</template>

<script lang="ts" setup>
  import type { EducationEntry } from '@/types/content'

  defineProps<{
    entry: EducationEntry
  }>()
</script>

<style scoped>
.education-card {
  display: flex;
  gap: 16px;
  padding: 24px;
}

.education-icon {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: rgba(var(--v-theme-onSurface), 0.06);
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
}

.education-degree {
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.education-institution {
  margin-top: 4px;
  font-size: 0.9375rem;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.education-period {
  margin-top: 8px;
  font-size: 0.875rem;
  color: rgba(var(--v-theme-onSurface), 0.5);
}
</style>
