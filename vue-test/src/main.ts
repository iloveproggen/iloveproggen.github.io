import { createApp } from 'vue'
import App from './App.vue'
import { defineCustomElements } from '@michellegerwald/gigax-designsystem/loader'

defineCustomElements(window)

createApp(App).mount('#app')