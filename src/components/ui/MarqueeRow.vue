<template>
  <div
    class="marquee"
    :class="{ 'marquee--reverse': reverse, 'marquee--fade': fade }"
    :style="{ '--marquee-duration': `${duration}s`, '--marquee-gap': gap }"
  >
    <!-- The track holds two identical copies; shifting it by exactly -50%
         lands copy two where copy one started, so the loop is seamless.
         The second copy is hidden from assistive tech to avoid reading
         everything twice. -->
    <div class="marquee-track">
      <div class="marquee-group">
        <slot />
      </div>

      <div aria-hidden="true" class="marquee-group">
        <slot />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  /** Infinite horizontal ticker. Pauses on hover; static under reduced motion. */
  withDefaults(defineProps<{
    duration?: number
    reverse?: boolean
    fade?: boolean
    gap?: string
  }>(), {
    duration: 40,
    reverse: false,
    fade: true,
    gap: '12px',
  })
</script>

<style scoped>
.marquee {
  overflow: hidden;
  width: 100%;
}

.marquee--fade {
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll var(--marquee-duration) linear infinite;
}

.marquee--reverse .marquee-track {
  animation-direction: reverse;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: var(--marquee-gap);
  padding-right: var(--marquee-gap);
}

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}
</style>
