<template>
  <section id="projects" class="projects-section">
    <div class="app-container projects-intro">
      <SectionHeading
        center
        subtitle="Every project has a live demo you can try."
        title="Recent projects"
      />
    </div>

    <!--
      Each slide pins to the viewport while the next one scrolls up
      over it, so the projects stack like a deck. Behind every card the
      project's name runs as a giant ticker.
    -->
    <div class="projects-stack">
      <div
        v-for="(project, i) in featuredProjects"
        :key="project.id"
        class="project-slide"
        :style="{ zIndex: i + 1 }"
      >
        <MarqueeRow
          class="project-ticker"
          :duration="28"
          :fade="false"
          gap="0.35em"
          :reverse="i % 2 === 1"
        >
          <span v-for="n in 3" :key="n" class="project-ticker-text">{{ project.name.toUpperCase() }}</span>
        </MarqueeRow>

        <ProjectCardFeatured v-reveal class="project-slide-card" :project="project" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import MarqueeRow from '@/components/ui/MarqueeRow.vue'
  import ProjectCardFeatured from '@/components/ui/ProjectCardFeatured.vue'
  import SectionHeading from '@/components/ui/SectionHeading.vue'
  import { projects } from '@/data/projects'

  const featuredProjects = computed(() => projects.filter(p => p.variant === 'featured'))
</script>

<style scoped>
.projects-section {
  padding-top: 80px;
}

@media (min-width: 840px) {
  .projects-section {
    padding-top: 140px;
  }
}

.projects-intro {
  margin-bottom: 24px;
}

.project-slide {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100svh;
  padding: calc(var(--nav-offset) - 8px) 16px 32px;
  /* Opaque so a slide fully covers the one pinned beneath it. */
  background-color: rgb(var(--v-theme-background));
  overflow-x: clip;
}

@media (min-width: 840px) {
  .project-slide {
    padding-inline: 24px;
  }
}

.project-ticker {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  pointer-events: none;
}

.project-ticker-text {
  font-weight: 800;
  font-size: clamp(5rem, 15vw, 13rem);
  line-height: 1;
  letter-spacing: -0.05em;
  white-space: nowrap;
  color: rgba(var(--v-theme-onBackground), 0.92);
}

/* On phones the card fills the width, so the ticker behind it would only
   show as clipped letters at the edges. */
@media (max-width: 599px) {
  .project-ticker {
    display: none;
  }
}

.project-slide-card {
  position: relative;
  z-index: 1;
}
</style>
