<template>
  <header class="app-header" :class="{ 'app-header--scrolled': scrolled, 'app-header--open': menuOpen }">
    <div class="nav-shell">
      <nav aria-label="Primary" class="nav-bar">
        <a aria-label="Nadim El Chammaii, home" class="nav-wordmark" href="#" @click="menuOpen = false">nadim<span class="text-primary">.</span>dev</a>

        <div v-if="mdAndUp" class="nav-links">
          <a
            v-for="item in navItems"
            :key="item.href"
            class="nav-link"
            :href="item.href"
          >{{ item.label }}</a>
        </div>

        <div class="nav-actions">
          <PillButton
            v-if="mdAndUp"
            aria-label="Download CV"
            class="nav-cv"
            :href="profile.cvUrl"
            icon="mdi-download"
          >CV</PillButton>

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
            aria-controls="mobile-menu"
            :aria-expanded="menuOpen"
            :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
            density="comfortable"
            icon
            variant="text"
            @click="menuOpen = !menuOpen"
          >
            <v-icon :icon="menuOpen ? 'mdi-close' : 'mdi-menu'" />
          </v-btn>
        </div>
      </nav>

      <!-- Mobile menu: the pill itself grows downward into a card. -->
      <div
        v-if="!mdAndUp"
        id="mobile-menu"
        :aria-hidden="!menuOpen"
        class="nav-menu"
        :inert="!menuOpen"
      >
        <nav aria-label="Mobile" class="nav-menu-inner">
          <a
            v-for="item in navItems"
            :key="item.href"
            class="nav-menu-link"
            :href="item.href"
            @click="menuOpen = false"
          >{{ item.label }}</a>

          <PillButton
            class="nav-menu-cv"
            :href="profile.cvUrl"
            icon="mdi-download"
            @click="menuOpen = false"
          >Download CV</PillButton>
        </nav>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
  import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { useDisplay } from 'vuetify'
  import PillButton from '@/components/ui/PillButton.vue'
  import { useAppTheme } from '@/composables/useAppTheme'
  import { navItems } from '@/data/navigation'
  import { profile } from '@/data/profile'

  const { mdAndUp } = useDisplay()
  const { isDark, toggleTheme } = useAppTheme()

  const menuOpen = ref(false)

  // Close the menu if the screen grows into the desktop layout, or on Escape.
  watch(mdAndUp, desktop => {
    if (desktop) {
      menuOpen.value = false
    }
  })

  function onKeydown (event: KeyboardEvent) {
    if (event.key === 'Escape') {
      menuOpen.value = false
    }
  }

  // The pill is transparent over the hero and gains a blurred backdrop once
  // the page scrolls, so it stays legible over any section.
  const scrolled = ref(false)
  function onScroll () {
    scrolled.value = window.scrollY > 24
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeydown)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKeydown)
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

.nav-shell {
  pointer-events: auto;
  max-width: 880px;
  margin-inline: auto;
  overflow: hidden;
  border-radius: 30px;
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.35);
  border: 1px solid rgba(var(--v-theme-onSurface), 0.08);
  backdrop-filter: blur(18px) saturate(140%);
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.app-header--scrolled .nav-shell,
.app-header--open .nav-shell {
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.72);
  border-color: rgba(var(--v-theme-onSurface), 0.1);
}

.app-header--open .nav-shell {
  background-color: rgba(var(--v-theme-surfaceContainerHigh), 0.94);
}

.nav-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding-inline: 24px 10px;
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
  gap: 6px;
}

/* Compact pill: the centered links leave little room on the right. */
.nav-actions .nav-cv {
  min-height: 40px;
  gap: 10px;
  padding: 4px 4px 4px 16px;
}

.nav-actions .nav-cv :deep(.pill-button-icon) {
  width: 30px;
  height: 30px;
}

.nav-menu-cv {
  align-self: flex-start;
  margin-top: 12px;
}

.nav-menu {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.app-header--open .nav-menu {
  grid-template-rows: 1fr;
}

.nav-menu-inner {
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-inline: 24px;
  opacity: 0;
  transition: opacity 0.25s ease, padding 0.4s ease;
}

.app-header--open .nav-menu-inner {
  padding-block: 4px 20px;
  opacity: 1;
}

.nav-menu-link {
  padding-block: 10px;
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
}

@media (prefers-reduced-motion: reduce) {
  .nav-menu,
  .nav-menu-inner {
    transition: none;
  }
}
</style>
