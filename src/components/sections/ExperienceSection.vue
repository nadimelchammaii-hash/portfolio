<template>
  <section id="experience" class="app-container section-spacing">
    <SectionHeading title="Experience">
      <template #action>
        <PillButton :href="profile.cvUrl" icon="mdi-download">Download CV</PillButton>
      </template>
    </SectionHeading>

    <div class="experience-list">
      <ExperienceItem
        v-for="(entry, i) in experienceEntries"
        :key="entry.id"
        v-reveal="i * 90"
        :entry="entry"
      />
    </div>
  </section>
</template>

<script lang="ts" setup>
  import ExperienceItem from '@/components/ui/ExperienceItem.vue'
  import PillButton from '@/components/ui/PillButton.vue'
  import SectionHeading from '@/components/ui/SectionHeading.vue'
  import { experienceEntries } from '@/data/experience'
  import { profile } from '@/data/profile'
</script>

<style scoped>
.experience-list {
  margin-top: 56px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
