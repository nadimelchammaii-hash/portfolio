/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Fonts — imported directly (rather than via a build-plugin) so it's
// obvious exactly which weights ship. Inter carries the whole type scale:
// 400–600 for body copy, 700–800 for the heavy, tightly tracked headings
// and the giant wordmarks.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
// Styles
import './styles/main.scss'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
