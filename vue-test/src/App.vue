<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref<'overview' | 'components' | 'tokens'>('overview')
const overviewCount = ref(0)

function setActiveTab(tab: 'overview' | 'components' | 'tokens') {
  activeTab.value = tab
}

function incrementOverviewCount() {
  overviewCount.value += 1
}
</script>

<style>
  * {
    font-family: var(--font-family-base);
  }
</style>

<template>
  <vf-body header="Design System Demo">
      <div slot="sidebar">
        <nav>
          <div>
            <vf-button
              :type="activeTab === 'overview' ? 'link' : 'linkNegative'"
              @fun="setActiveTab('overview')"
            >
              Overview
            </vf-button>
            <vf-button
              :type="activeTab === 'components' ? 'link' : 'linkNegative'"
              @fun="setActiveTab('components')"
            >
              Components
            </vf-button>
            <vf-button
              :type="activeTab === 'tokens' ? 'link' : 'linkNegative'"
              @fun="setActiveTab('tokens')"
            >
              Tokens
            </vf-button>
          </div>
        </nav>
      </div>
      <vf-header>
        <vf-content-box>
          <h1>Design System Demo</h1>
        </vf-content-box>
      </vf-header>

      <vf-main slot="content">
        <div style="margin-bottom: 20px;">
          <vf-content-box v-if="activeTab === 'overview'">
            <h1>Overview</h1>
            <p>A simple content area using provided components.</p>
            <h2>This tab gives a short summary of the design system demo.</h2>
            <p>Count: {{ overviewCount }}</p>
            <vf-button type="primary" @fun="incrementOverviewCount">Increase counter</vf-button>
          </vf-content-box>

          <vf-content-box v-else-if="activeTab === 'components'">
            <h1>Components</h1>
            <p>Use the sidebar to switch between different sections of the page.</p>
            <vf-button type="link" @fun="setActiveTab('tokens')">Go to tokens</vf-button>
          </vf-content-box>

          <vf-content-box v-else>
            <h1>Tokens</h1>
            <p>Design tokens control color, spacing, and typography across the system.</p>
            <vf-button type="link" @fun="setActiveTab('overview')">Back to overview</vf-button>
          </vf-content-box>
        </div>
      </vf-main>
    </vf-body>
</template>

<style scoped></style>
