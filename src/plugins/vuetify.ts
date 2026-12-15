/**
 * plugins/vuetify.ts
 *
 * Monochrome design system: near-black canvas, white type, neutral grey
 * surface steps, and a single warm accent (`primary`) used sparingly for
 * highlights and the hero glow. Solid buttons use `primaryContainer`, which
 * is the inverse of the page (white on dark, black on light).
 *
 * Dark is the default theme. A visitor who explicitly toggles to light has
 * that choice persisted to localStorage and reapplied by useAppTheme's
 * applyStoredPreference(), called once on app mount.
 *
 * Framework documentation: https://vuetifyjs.com
 */

import { createVuetify } from 'vuetify'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        dark: true,
        colors: {
          background: '#0a0a0a',
          surface: '#0a0a0a',
          // Tonal surface steps for cards, pills and the floating nav, so they
          // read as distinct from the page background.
          surfaceContainerLowest: '#070707',
          surfaceContainerLow: '#101010',
          surfaceContainer: '#141414',
          surfaceContainerHigh: '#1c1c1c',
          surfaceContainerHighest: '#262626',
          onBackground: '#f5f5f5',
          onSurface: '#f5f5f5',
          onSurfaceVariant: '#a3a3a3',
          outline: '#525252',
          outlineVariant: '#2a2a2a',
          // Warm accent (text/icons/glow) vs. the inverse solid fill used for
          // primary buttons.
          primary: '#f4b27c',
          onPrimary: '#2a1300',
          primaryContainer: '#f5f5f5',
          onPrimaryContainer: '#0a0a0a',
          secondary: '#d4d4d4',
          onSecondary: '#0a0a0a',
          secondaryContainer: '#262626',
          onSecondaryContainer: '#e5e5e5',
          tertiary: '#4ade80',
          onTertiary: '#052e16',
          tertiaryContainer: '#14532d',
          onTertiaryContainer: '#dcfce7',
          error: '#ffb4ab',
          onError: '#690005',
          errorContainer: '#93000a',
          onErrorContainer: '#ffdad6',
          info: '#60a5fa',
          success: '#4ade80',
          warning: '#fbbf24',
        },
      },
      light: {
        dark: false,
        colors: {
          background: '#fafafa',
          surface: '#fafafa',
          surfaceContainerLowest: '#ffffff',
          surfaceContainerLow: '#ffffff',
          surfaceContainer: '#ffffff',
          surfaceContainerHigh: '#f0f0f0',
          surfaceContainerHighest: '#e5e5e5',
          onBackground: '#0a0a0a',
          onSurface: '#0a0a0a',
          onSurfaceVariant: '#525252',
          outline: '#a3a3a3',
          outlineVariant: '#e5e5e5',
          primary: '#b45309',
          onPrimary: '#ffffff',
          primaryContainer: '#0a0a0a',
          onPrimaryContainer: '#fafafa',
          secondary: '#404040',
          onSecondary: '#ffffff',
          secondaryContainer: '#e5e5e5',
          onSecondaryContainer: '#262626',
          tertiary: '#16a34a',
          onTertiary: '#ffffff',
          tertiaryContainer: '#bbf7d0',
          onTertiaryContainer: '#052e16',
          error: '#dc2626',
          onError: '#ffffff',
          errorContainer: '#fee2e2',
          onErrorContainer: '#7f1d1d',
          info: '#2563eb',
          success: '#16a34a',
          warning: '#d97706',
        },
      },
    },
  },
  display: {
    mobileBreakpoint: 'md',
    thresholds: {
      xs: 0,
      sm: 600,
      md: 840,
      lg: 1145,
      xl: 1545,
      xxl: 2138,
    },
  },
})
