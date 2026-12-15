<template>
  <footer class="app-footer">
    <div class="app-container footer-top">
      <div class="footer-columns">
        <div class="footer-column">
          <p class="footer-column-label">(socials)</p>

          <a
            v-for="social in socials"
            :key="social.label"
            class="footer-link"
            :href="social.href"
            :rel="social.external ? 'noopener noreferrer' : undefined"
            :target="social.external ? '_blank' : undefined"
          >{{ social.label }}</a>
        </div>

        <div class="footer-column">
          <p class="footer-column-label">(navigation)</p>

          <a
            v-for="item in navItems"
            :key="item.href"
            class="footer-link"
            :href="item.href"
          >{{ item.label }}</a>
        </div>
      </div>

      <div class="footer-meta">
        <a class="footer-back-to-top" href="#">
          Back to top
          <v-icon icon="mdi-arrow-up" size="16" />
        </a>

        <p class="footer-copyright">© {{ year }} {{ profile.name }}</p>
      </div>
    </div>

    <div aria-hidden="true" class="footer-wordmark giant-wordmark">nadim<span class="text-primary">.</span>dev</div>
  </footer>
</template>

<script lang="ts" setup>
  import { navItems } from '@/data/navigation'
  import { profile, UPWORK_URL, whatsappUrl } from '@/data/profile'

  const year = new Date().getFullYear()

  const socials = [
    { label: 'GitHub', href: profile.githubUrl, external: true },
    { label: 'LinkedIn', href: profile.linkedinUrl, external: true },
    { label: 'Upwork', href: UPWORK_URL, external: true },
    { label: 'WhatsApp', href: whatsappUrl(), external: true },
    { label: 'Email', href: `mailto:${profile.email}`, external: true },
  ]
</script>

<style scoped>
.app-footer {
  overflow: hidden;
  padding-top: 64px;
  background-color: rgb(var(--v-theme-background));
  border-top: 1px solid rgba(var(--v-theme-onSurface), 0.06);
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
}

.footer-columns {
  display: flex;
  gap: 56px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-column-label {
  margin-bottom: 6px;
  font-size: 0.9375rem;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.footer-link {
  font-weight: 700;
  letter-spacing: -0.02em;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: rgb(var(--v-theme-primary));
}

.footer-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

@media (min-width: 600px) {
  .footer-meta {
    align-items: flex-end;
  }
}

.footer-back-to-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: rgb(var(--v-theme-onSurface));
  text-decoration: none;
}

.footer-copyright {
  font-size: 0.875rem;
  color: rgb(var(--v-theme-onSurfaceVariant));
}

.footer-wordmark {
  margin-top: 48px;
  margin-bottom: -0.06em;
  text-align: center;
  color: rgb(var(--v-theme-onBackground));
}
</style>
