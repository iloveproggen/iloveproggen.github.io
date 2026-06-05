<script setup lang="ts">
import { computed, ref } from 'vue'

/*

Components die erstellt werden mussten:

- Sidebar mit Suchfeld und Workflow-Liste
- Topbar mit Tab-Strip und User-/Tool-Area
- Zentrales Dashboard-Canvas mit Summary-Kacheln
- Detail-Panel rechts
- Execution-Log-Liste
- Kleine Status-Pills, Badges und Icon-Buttons

*/

type DashboardTabId = 'today' | 'yesterday' | 'tomorrow'

type WorkflowStatus = 'success' | 'warning' | 'error' | 'neutral'

type DashboardTab = {
  id: DashboardTabId
  label: string
  title: string
  description: string
  status: string
  server: string
  startTime: string
  duration: string
  user: string
  progress: string
  log: Array<{ time: string; label: string; tone: WorkflowStatus }>
}

type WorkflowItem = {
  name: string
  status: WorkflowStatus
  tone: WorkflowStatus
  active: boolean
}

const dashboardTabs: DashboardTab[] = [
  {
    id: 'today',
    label: 'Today',
    title: 'Daily Billing Process',
    description:
      'Workflow execution details and monitoring information would be displayed here.',
    status: 'Completed',
    server: 'PROD-WF-01',
    startTime: '12:00:00',
    duration: '00:05:32',
    user: 'billing-ops',
    progress: 'All steps completed successfully with a clean validation pass.',
    log: [
      { time: '12:00:00', label: 'Workflow started', tone: 'success' },
      { time: '12:03:15', label: 'Data validation completed', tone: 'success' },
      { time: '12:05:32', label: 'Workflow completed successfully', tone: 'success' },
    ],
  },
  {
    id: 'yesterday',
    label: 'Yesterday',
    title: 'Settlement Review Batch',
    description:
      'The previous run paused briefly during an external handoff and resumed after retry.',
    status: 'Warning',
    server: 'PROD-WF-02',
    startTime: '18:10:00',
    duration: '00:08:11',
    user: 'finance-ops',
    progress: 'One upstream dependency triggered a warning before the batch recovered.',
    log: [
      { time: '18:10:00', label: 'Workflow started', tone: 'success' },
      { time: '18:14:41', label: 'External service timeout detected', tone: 'warning' },
      { time: '18:18:11', label: 'Batch completed after retry', tone: 'success' },
    ],
  },
  {
    id: 'tomorrow',
    label: 'Tomorrow',
    title: 'Release Coordination Window',
    description:
      'Planned execution window for deployment checks, validations, and handover tasks.',
    status: 'Planned',
    server: 'PROD-WF-03',
    startTime: '07:30:00',
    duration: '00:12:00',
    user: 'release-mgmt',
    progress: 'The workflow is queued and waiting for the change window to open.',
    log: [
      { time: '07:30:00', label: 'Scheduled trigger prepared', tone: 'neutral' },
      { time: '07:34:00', label: 'Release checklist queued', tone: 'neutral' },
      { time: '07:42:00', label: 'Waiting for approval gate', tone: 'warning' },
    ],
  },
]

const plannedWorkflows: WorkflowItem[] = [
  { name: 'Billing Application', status: 'success', tone: 'success', active: true },
  { name: 'Invoice Generation', status: 'warning', tone: 'warning', active: false },
  { name: 'Payment Processing', status: 'error', tone: 'error', active: false },
  { name: 'Data Integration', status: 'neutral', tone: 'neutral', active: false },
  { name: 'Reporting Suite', status: 'success', tone: 'success', active: false },
  { name: 'Monthly Reports', status: 'success', tone: 'success', active: false },
  { name: 'Customer Management', status: 'warning', tone: 'warning', active: false },
  { name: 'System Maintenance', status: 'success', tone: 'success', active: false },
]

const activeTab = ref<DashboardTabId>('today')
const defaultDashboard = dashboardTabs[0]!

const activeDashboard = computed<DashboardTab>(
  () => dashboardTabs.find((tab) => tab.id === activeTab.value) ?? defaultDashboard,
)

const toneStyles: Record<WorkflowStatus, { icon: string; dot: string; pill: string }> = {
  success: { icon: 'text-emerald-600', dot: 'bg-emerald-500', pill: 'bg-emerald-500' },
  warning: { icon: 'text-amber-500', dot: 'bg-amber-500', pill: 'bg-amber-500' },
  error: { icon: 'text-rose-600', dot: 'bg-rose-500', pill: 'bg-rose-500' },
  neutral: { icon: 'text-slate-500', dot: 'bg-slate-400', pill: 'bg-slate-500' },
}

function setActiveTab(tab: DashboardTabId) {
  activeTab.value = tab
}

function toneIconClass(status: WorkflowStatus) {
  return toneStyles[status].icon
}

function toneDotClass(status: WorkflowStatus) {
  return toneStyles[status].dot
}

function tonePillClass(status: WorkflowStatus) {
  return toneStyles[status].pill
}
</script>

<template>
  <!-- ##gigax design system## vf-body -->
  <vf-body header="ProvisCron">
    <div slot="sidebar" class="h-full">
      <aside class="h-full py-4 text-slate-800">
        <div class="flex items-start justify-between gap-3 px-4 pb-3">
          <div>
            <p class="mb-1 text-[11px] uppercase tracking-[0.08em] text-slate-500">
              Planned Workflows
            </p>
            <h2 class="m-0 text-lg font-semibold text-slate-800">Overview</h2>
          </div>
          <div class="flex items-center gap-2" aria-hidden="true">
            <button
              class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-sm text-slate-500"
              type="button"
            >
              +
            </button>
            <button
              class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-sm text-slate-500"
              type="button"
            >
              ⌕
            </button>
          </div>
        </div>

        <label
          class="mx-4 mb-3 flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-500"
        >
          <span aria-hidden="true">⌕</span>
          <input
            class="w-full border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            type="search"
            placeholder="Search workflows..."
          />
        </label>

        <nav class="grid gap-1.5 px-1.5" aria-label="Planned workflows">
          <button
            v-for="workflow in plannedWorkflows"
            :key="workflow.name"
            class="grid grid-cols-[18px_minmax(0,1fr)_10px] items-center gap-2.5 rounded-lg border-0 bg-transparent px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-100"
            :class="{ 'bg-blue-50 ring-1 ring-blue-200': workflow.active }"
            type="button"
          >
            <span class="text-sm" :class="toneIconClass(workflow.tone)">▣</span>
            <span class="truncate">{{ workflow.name }}</span>
            <span class="h-2 w-2 justify-self-end rounded-full" :class="toneDotClass(workflow.tone)"></span>
          </button>
        </nav>
      </aside>
    </div>

    <div
      slot="content"
      class="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(0,138,0,0.08),_transparent_30%),linear-gradient(180deg,#f8fafb_0%,#eef2f6_100%)]"
    >
      <div class="min-h-screen p-4 text-slate-800 lg:p-[18px]">
        <header class="mb-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            class="inline-flex w-fit rounded-xl bg-slate-200/80 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
            role="tablist"
            aria-label="Date range"
          >
            <!-- ##gigax design system## vf-button -->
            <vf-button
              v-for="tab in dashboardTabs"
              :key="tab.id"
              class="min-w-[92px] px-4 py-2 text-sm font-medium"
              :type="activeTab === tab.id ? 'primary' : 'secondary'"
              :state="activeTab === tab.id ? 'selected' : undefined"
              @fun="setActiveTab(tab.id)"
            >
              {{ tab.label }}
            </vf-button>
          </div>

          <div class="flex items-center gap-2 text-slate-500">
            <button
              class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-sm text-slate-500"
              type="button"
              aria-label="Settings"
            >
              ⚙
            </button>
            <span class="text-sm">Tools</span>
            <span class="text-xs">⌄</span>
            <div class="grid h-7 w-7 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              F
            </div>
            <div class="grid gap-0.5 leading-tight">
              <strong class="text-[13px] text-slate-800">Fernando 15</strong>
              <span class="text-xs text-slate-500">Admin</span>
            </div>
            <span class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-sm text-slate-500">
              ↗
            </span>
          </div>
        </header>

        <main class="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
          <section class="min-w-0">
            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="min-h-[686px] rounded-xl p-5" :elevation="true">
              <p class="mb-1.5 text-[11px] uppercase tracking-[0.08em] text-slate-500">
                Workflow Canvas
              </p>
              <h1 class="mb-2.5 text-[18px] font-semibold text-slate-800">
                {{ activeDashboard.title }}
              </h1>
              <p class="mb-4 text-sm text-slate-500">{{ activeDashboard.description }}</p>

              <div class="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <article class="rounded-xl border border-slate-300 bg-gradient-to-b from-white to-slate-50 p-3">
                  <span class="mb-1.5 block text-xs text-slate-500">Status</span>
                  <strong class="text-sm text-slate-800">{{ activeDashboard.status }}</strong>
                </article>
                <article class="rounded-xl border border-slate-300 bg-gradient-to-b from-white to-slate-50 p-3">
                  <span class="mb-1.5 block text-xs text-slate-500">Server</span>
                  <strong class="text-sm text-slate-800">{{ activeDashboard.server }}</strong>
                </article>
                <article class="rounded-xl border border-slate-300 bg-gradient-to-b from-white to-slate-50 p-3">
                  <span class="mb-1.5 block text-xs text-slate-500">Start Time</span>
                  <strong class="text-sm text-slate-800">{{ activeDashboard.startTime }}</strong>
                </article>
                <article class="rounded-xl border border-slate-300 bg-gradient-to-b from-white to-slate-50 p-3">
                  <span class="mb-1.5 block text-xs text-slate-500">Duration</span>
                  <strong class="text-sm text-slate-800">{{ activeDashboard.duration }}</strong>
                </article>
              </div>

              <div
                class="min-h-[520px] rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,250,252,0.95)),radial-gradient(circle_at_top_right,rgba(42,116,255,0.08),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(40,167,69,0.08),transparent_28%)] p-4"
              >
                <div
                  class="rounded-xl border border-slate-200 bg-white/95 p-4 shadow-[0_18px_45px_rgba(29,39,52,0.05)]"
                >
                  <div class="mb-2.5 flex items-start justify-between gap-3">
                    <div>
                      <p class="mb-1.5 text-[11px] uppercase tracking-[0.08em] text-slate-500">
                        Selected workflow
                      </p>
                      <h2 class="m-0 text-lg font-semibold text-slate-800">
                        {{ activeDashboard.title }}
                      </h2>
                    </div>
                    <!-- ##gigax design system## vf-button -->
                    <vf-button class="min-w-[132px] px-4 py-2 text-sm font-medium" type="alternative">
                      Open details
                    </vf-button>
                  </div>

                  <p class="m-0 text-sm text-slate-500">{{ activeDashboard.progress }}</p>

                  <div class="mt-4 flex flex-wrap gap-2">
                    <span
                      class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold text-white"
                      :class="tonePillClass('success')"
                    >
                      Success
                    </span>
                    <span
                      class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold text-white"
                      :class="tonePillClass('neutral')"
                    >
                      Monitoring
                    </span>
                    <span
                      class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold text-white"
                      :class="tonePillClass('warning')"
                    >
                      Audit trail
                    </span>
                  </div>
                </div>
              </div>
            </vf-content-box>
          </section>

          <aside class="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="rounded-xl p-4" :elevation="true">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="mb-1.5 text-[11px] uppercase tracking-[0.08em] text-slate-500">
                    Workflow Details
                  </p>
                  <h2 class="m-0 text-lg font-semibold text-slate-800">
                    {{ activeDashboard.title }}
                  </h2>
                </div>
              </div>

              <dl class="mt-4 grid gap-2.5">
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">Name:</dt>
                  <dd class="m-0 text-sm text-slate-800">{{ activeDashboard.title }}</dd>
                </div>
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">Status:</dt>
                  <dd class="m-0 text-sm font-semibold text-emerald-600">
                    {{ activeDashboard.status }}
                  </dd>
                </div>
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">Server:</dt>
                  <dd class="m-0 text-sm text-slate-800">{{ activeDashboard.server }}</dd>
                </div>
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">Start Time:</dt>
                  <dd class="m-0 text-sm text-slate-800">{{ activeDashboard.startTime }}</dd>
                </div>
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">Duration:</dt>
                  <dd class="m-0 text-sm text-slate-800">{{ activeDashboard.duration }}</dd>
                </div>
                <div class="grid grid-cols-[88px_1fr] gap-2.5">
                  <dt class="text-xs text-slate-500">User:</dt>
                  <dd class="m-0 text-sm text-slate-800">{{ activeDashboard.user }}</dd>
                </div>
              </dl>
            </vf-content-box>

            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="rounded-xl p-4" :elevation="true">
              <h3 class="mb-3 text-[15px] font-semibold text-slate-800">Execution Log</h3>
              <ul class="grid gap-2">
                <li
                  v-for="entry in activeDashboard.log"
                  :key="entry.time + entry.label"
                  class="grid grid-cols-[54px_8px_minmax(0,1fr)] items-start gap-2.5"
                >
                  <span class="block text-xs text-slate-500">{{ entry.time }}</span>
                  <span class="mt-[5px] h-2 w-2 rounded-full" :class="toneDotClass(entry.tone)"></span>
                  <span class="text-sm leading-5 text-slate-700">{{ entry.label }}</span>
                </li>
              </ul>
            </vf-content-box>
          </aside>
        </main>
      </div>
    </div>
  </vf-body>
</template>
