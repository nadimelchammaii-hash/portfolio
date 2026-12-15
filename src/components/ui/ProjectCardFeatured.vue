<template>
  <article class="project-card">
    <a
      :aria-label="`Open the ${project.name} live demo in a new tab`"
      class="project-visual"
      :href="project.demoUrl"
      rel="noopener noreferrer"
      target="_blank"
    >
      <img
        :alt="project.screenshotAlt"
        class="project-screenshot"
        loading="lazy"
        :src="project.screenshot"
      >

      <span class="project-visual-hint">
        Try the live demo
        <v-icon icon="mdi-arrow-top-right" size="16" />
      </span>
    </a>

    <div class="project-footer">
      <div class="project-heading">
        <h3 class="project-title">{{ project.name }}</h3>
        <p class="project-outcome">{{ project.outcome }}</p>
      </div>

      <div class="project-actions">
        <button class="project-details-btn" type="button" @click="detailsOpen = true">
          Case study
        </button>

        <a
          v-for="link in project.links"
          :key="link.label"
          :aria-label="`${project.name} ${link.label} source on GitHub`"
          class="project-icon-link"
          :href="link.url"
          rel="noopener noreferrer"
          target="_blank"
          :title="`${link.label} repo`"
        >
          <v-icon :icon="link.icon" size="18" />
        </a>

        <PillButton external :href="project.demoUrl" variant="solid">Live demo</PillButton>
      </div>
    </div>

    <v-dialog v-model="detailsOpen" max-width="820" scrollable>
      <div class="details surface-card">
        <div class="details-header">
          <div>
            <p class="details-eyebrow">Case study</p>
            <h3 class="details-title display-heading">{{ project.name }}</h3>
          </div>

          <v-btn aria-label="Close case study" icon variant="text" @click="detailsOpen = false">
            <v-icon icon="mdi-close" />
          </v-btn>
        </div>

        <div class="details-body">
          <p class="details-outcome">{{ project.outcome }}</p>

          <ul class="details-bullets">
            <li v-for="bullet in project.bullets" :key="bullet">
              <v-icon color="primary" icon="mdi-check" size="18" />
              <span>{{ bullet }}</span>
            </li>
          </ul>

          <img
            v-if="project.extraScreenshot"
            :alt="project.extraScreenshotAlt"
            class="details-screenshot"
            loading="lazy"
            :src="project.extraScreenshot"
          >

          <h4 class="details-subheading">How it's built</h4>
          <p class="details-description">{{ project.description }}</p>

          <div class="details-tech">
            <span v-for="tech in project.tech" :key="tech" class="tag-pill">{{ tech }}</span>
          </div>

          <div class="details-links">
            <PillButton external :href="project.demoUrl" variant="solid">Try the live demo</PillButton>

            <PillButton
              v-for="link in project.links"
              :key="link.label"
              external
              :href="link.url"
              icon="mdi-github"
            >{{ link.label }}</PillButton>
          </div>
        </div>
      </div>
    </v-dialog>
  </article>
</template>

<script lang="ts" setup>
  import type { Project } from '@/types/content'
  import { ref } from 'vue'
  import PillButton from './PillButton.vue'

  defineProps<{
    project: Project
  }>()

  const detailsOpen = ref(false)
</script>

<style scoped>
/* Width is capped by the viewport height too (desktop), so the 16:10
   screenshot plus footer always fits inside the pinned 100svh slide. */
.project-card {
  width: min(820px, 100%);
  padding: 10px;
  border-radius: 24px;
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.75);
  border: 1px solid rgba(var(--v-theme-onSurface), 0.1);
  backdrop-filter: blur(20px);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.75);
}

@media (min-width: 840px) {
  .project-card {
    width: min(820px, calc((100svh - var(--nav-offset) - 160px) * 1.6 + 20px));
  }
}

.project-visual {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  border-radius: 16px;
  overflow: hidden;
  background-color: rgb(var(--v-theme-surface));
}

.project-screenshot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.project-visual:hover .project-screenshot {
  transform: scale(1.03);
}

.project-visual-hint {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #fff;
  background-color: rgba(10, 10, 10, 0.7);
  backdrop-filter: blur(8px);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.project-visual:hover .project-visual-hint,
.project-visual:focus-visible .project-visual-hint {
  opacity: 1;
  transform: none;
}

.project-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 8px 6px 10px;
}

.project-heading {
  min-width: 0;
  flex: 1 1 260px;
}

.project-title {
  font-size: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.project-outcome {
  margin-top: 4px;
  font-size: 0.9375rem;
  line-height: 1.4;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.project-details-btn {
  padding: 10px 14px;
  white-space: nowrap;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgb(var(--v-theme-onSurface));
  transition: background-color 0.2s ease;
}

.project-details-btn:hover,
.project-icon-link:hover {
  background-color: rgba(var(--v-theme-onSurface), 0.08);
}

.project-icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: rgb(var(--v-theme-onSurface));
  transition: background-color 0.2s ease;
}

@media (max-width: 599px) {
  .project-card {
    padding: 8px;
    border-radius: 20px;
  }

  .project-visual {
    border-radius: 14px;
  }

  .project-footer {
    gap: 12px;
    padding: 14px 4px 4px 8px;
  }

  .project-title {
    font-size: 1.1875rem;
  }

  .project-outcome {
    font-size: 0.875rem;
  }
}

/* ---- Case study dialog ---- */
.details {
  display: flex;
  flex-direction: column;
  max-height: 90svh;
  border-radius: 24px;
  overflow: hidden;
  background-color: rgb(var(--v-theme-surfaceContainerLow));
}

.details-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 28px 20px 8px 28px;
}

.details-eyebrow {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
}

.details-title {
  margin-top: 4px;
  font-size: clamp(2rem, 5vw, 2.75rem);
}

.details-body {
  overflow-y: auto;
  padding: 8px 28px 28px;
}

.details-outcome {
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.5;
}

.details-bullets {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.details-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.details-bullets .v-icon {
  margin-top: 2px;
  flex: 0 0 auto;
}

.details-screenshot {
  display: block;
  width: 100%;
  margin-top: 24px;
  border-radius: 14px;
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
}

.details-subheading {
  margin-top: 28px;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.details-description {
  margin-top: 8px;
  line-height: 1.65;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.details-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.details-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}
</style>
