<template>
  <section id="about" class="app-container section-spacing">
    <SectionHeading title="About me" />

    <div class="about-grid">
      <div class="about-copy">
        <p
          v-for="(paragraph, i) in profile.aboutParagraphs"
          :key="i"
          v-reveal="i * 90"
          class="about-paragraph"
          :class="{ 'about-paragraph--lead': i === 0 }"
        >
          {{ paragraph }}
        </p>
      </div>

      <div v-reveal="120" class="about-side">
        <EducationCard v-for="entry in educationEntries" :key="entry.id" :entry="entry" />

        <div class="about-languages surface-card">
          <h3 class="about-side-title">Languages</h3>

          <div class="about-language-list">
            <span v-for="lang in languages" :key="lang.name" class="tag-pill">
              {{ lang.name }} · {{ lang.level }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
  import EducationCard from '@/components/ui/EducationCard.vue'
  import SectionHeading from '@/components/ui/SectionHeading.vue'
  import { educationEntries, languages } from '@/data/education'
  import { profile } from '@/data/profile'
</script>

<style scoped>
.about-grid {
  margin-top: 56px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}

@media (min-width: 960px) {
  .about-grid {
    grid-template-columns: 1.5fr 1fr;
    gap: 64px;
    align-items: start;
  }
}

.about-paragraph {
  font-size: 1.125rem;
  line-height: 1.65;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.about-paragraph + .about-paragraph {
  margin-top: 20px;
}

.about-paragraph--lead {
  font-size: clamp(1.1875rem, 2.2vw, 1.75rem);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.025em;
  color: rgb(var(--v-theme-onBackground));
}

.about-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.about-languages {
  padding: 24px;
}

.about-side-title {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.about-language-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
</style>
