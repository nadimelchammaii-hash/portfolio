<template>
  <header class="app-header" :class="{ 'app-header--scrolled': scrolled }">
    <nav aria-label="Primary" class="nav-pill">
      <a aria-label="Nadim El Chammaii, home" class="nav-wordmark" href="#">nadim<span class="text-primary">.</span>dev</a>

      <div v-if="mdAndUp" class="nav-links">
        <a
          v-for="item in navItems"
          :key="item.href"
          class="nav-link"
          :href="item.href"
        >{{ item.label }}</a>
      </div>

      <div class="nav-actions">
        <v-btn
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          density="comfortable"
          icon
          variant="text"
          @click="toggleTheme"
        >
          <v-icon :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'" size="20" />
        </v-btn>

        <v-btn
          v-if="!mdAndUp"
          aria-label="Open menu"
          density="comfortable"
          icon
          variant="text"
          @click="drawer = true"
        >
          <v-icon icon="mdi-menu" />
        </v-btn>
      </div>
    </nav>
  </header>

  <v-navigation-drawer
    v-model="drawer"
    color="surfaceContainerLow"
    location="right"
    temporary
    width="300"
  >
    <div class="d-flex justify-end pa-3">
      <v-btn aria-label="Close menu" icon variant="text" @click="drawer = false">
        <v-icon icon="mdi-close" />
      </v-btn>
    </div>

    <nav aria-label="Mobile" class="drawer-links">
      <a
        v-for="item in navItems"
        :key="item.href"
        class="drawer-link"
        :href="item.href"
        @click="drawer = false"
      >{{ item.label }}</a>
    </nav>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
  import { onBeforeUnmount, onMounted, ref } from 'vue'
  import { useDisplay } from 'vuetify'
  import { useAppTheme } from '@/composables/useAppTheme'
  import { navItems } from '@/data/navigation'

  const { mdAndUp } = useDisplay()
  const { isDark, toggleTheme } = useAppTheme()

  const drawer = ref(false)

  // The pill is transparent over the hero and gains a blurred backdrop once
  // the page scrolls, so it stays legible over any section.
  const scrolled = ref(false)
  function onScroll () {
    scrolled.value = window.scrollY > 24
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: 1000;
  padding-inline: 16px;
  pointer-events: none;
}

.nav-pill {
  pointer-events: auto;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 880px;
  height: 60px;
  margin-inline: auto;
  padding-inline: 24px 10px;
  border-radius: 9999px;
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.35);
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
  backdrop-filter: blur(18px) saturate(140%);
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.app-header--scrolled .nav-pill {
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.72);
  border-color: rgba(var(--v-theme-onSurface), 0.1);
}

.nav-wordmark {
  font-weight: 800;
  font-size: 1.125rem;
  letter-spacing: -0.05em;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
}

/* Centered regardless of the wordmark/actions widths on either side. */
.nav-links {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 12px;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.nav-link:hover {
  background-color: rgba(var(--v-theme-onSurface), 0.08);
}

.nav-actions {
  display: flex;
  align-items: center;
}

.drawer-links {
  display: flex;
  flex-direction: column;
  padding: 8px 24px;
}

.drawer-link {
  padding-block: 14px;
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
  border-bottom: 1px solid rgba(var(--v-theme-onSurface), 0.06);
}
</style>
