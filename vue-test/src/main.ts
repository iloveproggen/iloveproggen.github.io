import { createApp } from 'vue'
import App from './App.vue'
import '@iloveproggen/gigax-designsystem'
import { defineCustomElements } from '@iloveproggen/gigax-designsystem/loader'

defineCustomElements(window)

createApp(App).mount('#app')