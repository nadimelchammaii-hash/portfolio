<template>
  <a
    class="pill-button"
    :class="`pill-button--${variant}`"
    :href="href"
    :rel="external ? 'noopener noreferrer' : undefined"
    :target="external ? '_blank' : undefined"
  >
    <span class="pill-button-label"><slot /></span>

    <span aria-hidden="true" class="pill-button-icon">
      <v-icon :icon="icon" size="16" />
    </span>
  </a>
</template>

<script lang="ts" setup>
  /**
   * Rounded call-to-action link with a circular icon badge on the right.
   * `outline` sits on any background; `solid` is the inverse-filled primary
   * action (white on dark, black on light).
   */
  withDefaults(defineProps<{
    href: string
    variant?: 'outline' | 'solid'
    icon?: string
    external?: boolean
  }>(), {
    variant: 'outline',
    icon: 'mdi-arrow-top-right',
    external: false,
  })
</script>

<style scoped>
.pill-button {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 6px 6px 6px 20px;
  min-height: 48px;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.pill-button--outline {
  color: rgb(var(--v-theme-onBackground));
  border: 1px solid rgba(var(--v-theme-onBackground), 0.28);
  background-color: rgba(var(--v-theme-onBackground), 0.02);
}

.pill-button--outline:hover {
  border-color: rgba(var(--v-theme-onBackground), 0.6);
  background-color: rgba(var(--v-theme-onBackground), 0.08);
}

.pill-button--solid {
  color: rgb(var(--v-theme-onPrimaryContainer));
  background-color: rgb(var(--v-theme-primaryContainer));
  border: 1px solid rgb(var(--v-theme-primaryContainer));
}

.pill-button--solid:hover {
  background-color: rgba(var(--v-theme-primaryContainer), 0.85);
}

.pill-button-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.pill-button--outline .pill-button-icon {
  color: rgb(var(--v-theme-background));
  background-color: rgb(var(--v-theme-onBackground));
}

.pill-button--solid .pill-button-icon {
  color: rgb(var(--v-theme-primaryContainer));
  background-color: rgb(var(--v-theme-onPrimaryContainer));
}

.pill-button:hover .pill-button-icon {
  transform: rotate(45deg);
}

.pill-button:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: 3px;
}
</style>
