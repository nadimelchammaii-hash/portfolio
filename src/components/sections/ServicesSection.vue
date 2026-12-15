<template>
  <section id="services" class="section-spacing services-section">
    <div class="app-container">
      <SectionHeading title="How I can help your business">
        <template #action>
          <PillButton href="#contact">Get in touch</PillButton>
        </template>
      </SectionHeading>

      <div class="services-grid">
        <ServiceCard
          v-for="(service, i) in services"
          :key="service.id"
          v-reveal="i * 90"
          :service="service"
        />
      </div>
    </div>

    <!-- Every skill from data/skills.ts, tagged with its group's icon. -->
    <MarqueeRow v-reveal class="skills-marquee" :duration="55">
      <span v-for="skill in allSkills" :key="skill.label" class="skill-pill">
        <v-icon :icon="skill.icon" size="16" />
        {{ skill.label }}
      </span>
    </MarqueeRow>
  </section>
</template>

<script lang="ts" setup>
  import MarqueeRow from '@/components/ui/MarqueeRow.vue'
  import PillButton from '@/components/ui/PillButton.vue'
  import SectionHeading from '@/components/ui/SectionHeading.vue'
  import ServiceCard from '@/components/ui/ServiceCard.vue'
  import { services } from '@/data/services'
  import { skillGroups } from '@/data/skills'

  const allSkills = skillGroups.flatMap(group =>
    group.skills.map(label => ({ label, icon: group.icon })),
  )
</script>

<style scoped>
.services-grid {
  margin-top: 56px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 840px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
}

.skills-marquee {
  margin-top: 72px;
}

/* The marquee already reads as a section break, so the full section
   padding below it (plus Projects' own top padding) left a dead gap. */
.services-section {
  padding-bottom: 0;
}

.skill-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: rgb(var(--v-theme-onSurface));
  background-color: rgb(var(--v-theme-surfaceContainer));
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
}

.skill-pill .v-icon {
  color: rgb(var(--v-theme-onSurfaceVariant));
}
</style>
