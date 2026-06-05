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

function setActiveTab(tab: DashboardTabId) {
  activeTab.value = tab
}

function statusClass(status: WorkflowStatus) {
  return `tone-${status}`
}
</script>

<style>
  #app,
  #app *,
  vf-body {
    font-family: var(--font-family-base) !important;
  }

  html,
  body,
  button,
  input {
    font-family: var(--font-family-base);
  }

  body {
    margin: 0;
    min-width: 320px;
    background:
      radial-gradient(circle at top left, rgba(0, 138, 0, 0.08), transparent 30%),
      linear-gradient(180deg, #f8fafb 0%, #eef2f6 100%);
  }

  #app {
    min-height: 100vh;
  }
</style>

<template>
  <!-- ##gigax design system## vf-body -->
  <vf-body header="ProvisCron">
    <div slot="sidebar">
      <aside class="sidebar-shell">
        <div class="sidebar-head">
          <div>
            <p class="eyebrow">Planned Workflows</p>
            <h2>Overview</h2>
          </div>
          <div class="sidebar-actions" aria-hidden="true">
            <button class="icon-button" type="button">+</button>
            <button class="icon-button" type="button">⌕</button>
          </div>
        </div>

        <label class="search-bar">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search workflows..." />
        </label>

        <nav class="workflow-list" aria-label="Planned workflows">
          <button
            v-for="workflow in plannedWorkflows"
            :key="workflow.name"
            class="workflow-item"
            :class="{ active: workflow.active }"
            type="button"
          >
            <span class="workflow-icon" :class="statusClass(workflow.tone)">▣</span>
            <span class="workflow-name">{{ workflow.name }}</span>
            <span class="workflow-dot" :class="workflow.status"></span>
          </button>
        </nav>
      </aside>
    </div>

    <div slot="content">
      <div class="dashboard-shell">
        <header class="topbar">
          <div class="tab-strip" role="tablist" aria-label="Date range">
            <!-- ##gigax design system## vf-button -->
            <vf-button
              v-for="tab in dashboardTabs"
              :key="tab.id"
              class="tab-button"
              :type="activeTab === tab.id ? 'secondary' : 'secondary'"
              :state="activeTab === tab.id ? 'selected' : undefined"
              :width="150"
              @click="setActiveTab(tab.id)"
            >
              {{ tab.label }}
            </vf-button>
          </div>

          <div class="topbar-meta">
            <button class="toolbar-icon" type="button" aria-label="Settings">⚙</button>
            <span class="toolbar-label">Tools</span>
            <span class="toolbar-caret">⌄</span>
            <div class="user-badge" aria-label="Current user">F</div>
            <div class="user-info">
              <strong>Fernando 15</strong>
              <span>Admin</span>
            </div>
            <span class="toolbar-icon">↗</span>
          </div>
        </header>

        <main class="workspace-grid">
          <section class="center-pane">
            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="center-card" :elevation="true">
              <p class="section-label">Workflow Canvas</p>
              <h1>{{ activeDashboard.title }}</h1>
              <p class="lede">{{ activeDashboard.description }}</p>

              <div class="summary-grid">
                <article>
                  <span>Status</span>
                  <strong>{{ activeDashboard.status }}</strong>
                </article>
                <article>
                  <span>Server</span>
                  <strong>{{ activeDashboard.server }}</strong>
                </article>
                <article>
                  <span>Start Time</span>
                  <strong>{{ activeDashboard.startTime }}</strong>
                </article>
                <article>
                  <span>Duration</span>
                  <strong>{{ activeDashboard.duration }}</strong>
                </article>
              </div>

              <div class="canvas-stage">
                <div class="canvas-card">
                  <div class="canvas-card__header">
                    <div>
                      <p class="section-label">Selected workflow</p>
                      <h2>{{ activeDashboard.title }}</h2>
                    </div>
                    <!-- ##gigax design system## vf-button -->
                    <vf-button type="alternative" :width="132">Open details</vf-button>
                  </div>
                  <p>{{ activeDashboard.progress }}</p>
                  <div class="canvas-card__status-row">
                    <span class="canvas-pill tone-success">Success</span>
                    <span class="canvas-pill tone-neutral">Monitoring</span>
                    <span class="canvas-pill tone-warning">Audit trail</span>
                  </div>
                </div>
              </div>
            </vf-content-box>
          </section>

          <aside class="details-pane">
            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="details-card" :elevation="true">
              <div class="details-head">
                <div>
                  <p class="section-label">Workflow Details</p>
                  <h2>{{ activeDashboard.title }}</h2>
                </div>
              </div>

              <dl class="detail-list">
                <div>
                  <dt>Name:</dt>
                  <dd>{{ activeDashboard.title }}</dd>
                </div>
                <div>
                  <dt>Status:</dt>
                  <dd class="status completed">{{ activeDashboard.status }}</dd>
                </div>
                <div>
                  <dt>Server:</dt>
                  <dd>{{ activeDashboard.server }}</dd>
                </div>
                <div>
                  <dt>Start Time:</dt>
                  <dd>{{ activeDashboard.startTime }}</dd>
                </div>
                <div>
                  <dt>Duration:</dt>
                  <dd>{{ activeDashboard.duration }}</dd>
                </div>
                <div>
                  <dt>User:</dt>
                  <dd>{{ activeDashboard.user }}</dd>
                </div>
              </dl>
            </vf-content-box>

            <!-- ##gigax design system## vf-content-box -->
            <vf-content-box class="log-card" :elevation="true">
              <h3>Execution Log</h3>
              <ul>
                <li v-for="entry in activeDashboard.log" :key="entry.time + entry.label">
                  <span class="log-time">{{ entry.time }}</span>
                  <span class="log-bullet" :class="statusClass(entry.tone)"></span>
                  <span class="log-message">{{ entry.label }}</span>
                </li>
              </ul>
            </vf-content-box>
          </aside>
        </main>
      </div>
    </div>
  </vf-body>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

.sidebar-shell {
  height: 100%;
  padding: 16px 0 20px;
  color: #29313a;
}

.sidebar-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px 12px 14px;
}

.sidebar-head h2,
.details-head h2,
.canvas-card__header h2,
.center-card h1 {
  margin: 0;
  color: #20262e;
}

.eyebrow,
.section-label {
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 11px;
  color: #7a8491;
}

.sidebar-actions,
.topbar-meta,
.details-actions,
.canvas-card__status-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-button,
.toolbar-icon {
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(106, 117, 132, 0.18);
  border-radius: 50%;
  background: #fff;
  color: #6b7481;
  font-size: 14px;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 14px 12px;
  padding: 10px 12px;
  border: 1px solid rgba(106, 117, 132, 0.18);
  border-radius: 8px;
  background: #fff;
  color: #7c8796;
}

.search-bar input {
  width: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: #20262e;
}

.workflow-list {
  display: grid;
  gap: 6px;
  padding: 0 6px;
}

.workflow-item {
  width: 100%;
  display: grid;
  grid-template-columns: 18px 1fr 10px;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  color: #2c3540;
}

.workflow-item.active {
  background: rgba(7, 93, 255, 0.08);
  outline: 1px solid rgba(7, 93, 255, 0.22);
}

.workflow-icon {
  color: #5a6a7d;
  font-size: 14px;
}

.workflow-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
}

.workflow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  justify-self: end;
}

.workflow-dot.success,
.tone-success {
  background: #28a745;
}

.workflow-dot.warning,
.tone-warning {
  background: #f0ad4e;
}

.workflow-dot.error,
.tone-error {
  background: #ea4d4d;
}

.workflow-dot.neutral,
.tone-neutral {
  background: #7d8a99;
}

.dashboard-shell {
  padding: 16px 18px 18px;
  min-height: 100%;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.tab-strip {
  display: inline-flex;
  gap: 0;
  padding: 4px;
  border-radius: 11px;
  background: rgba(235, 239, 244, 0.95);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.tab-button {
  --vf-button-border-radius: 9px;
}

vf-button {
  padding: 0 14px;
}

.topbar-meta {
  gap: 10px;
  color: #5d6877;
}

.toolbar-label {
  font-size: 14px;
}

.toolbar-caret {
  margin-right: 2px;
  font-size: 12px;
}

.user-badge {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #2a74ff;
  color: #fff;
  font-weight: 600;
}

.user-info {
  display: grid;
  gap: 2px;
  line-height: 1.1;
}

.user-info strong {
  font-size: 13px;
  color: #1f2730;
}

.user-info span {
  font-size: 12px;
  color: #7b8592;
}

.workspace-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 14px;
  align-items: start;
}

.center-card,
.details-card,
.log-card {
  border-radius: 12px;
}

.center-card {
  min-height: 686px;
  padding: 18px 20px 20px;
}

.center-card h1 {
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 600;
}

.lede {
  margin: 0 0 14px;
  color: #65707f;
  font-size: 14px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.summary-grid article {
  padding: 10px 12px;
  border: 1px solid rgba(106, 117, 132, 0.16);
  border-radius: 10px;
  background: linear-gradient(180deg, #fff, #f7f9fb);
}

.summary-grid span,
.detail-list dt,
.log-time {
  display: block;
  margin-bottom: 6px;
  color: #7b8592;
  font-size: 12px;
}

.summary-grid strong,
.detail-list dd {
  margin: 0;
  font-size: 14px;
  color: #20262e;
}

.canvas-stage {
  min-height: 520px;
  padding: 18px;
  border-radius: 16px;
  border: 1px solid rgba(106, 117, 132, 0.12);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(248, 250, 252, 0.95)),
    radial-gradient(circle at top right, rgba(42, 116, 255, 0.08), transparent 32%),
    radial-gradient(circle at bottom left, rgba(40, 167, 69, 0.08), transparent 28%);
}

.canvas-card {
  max-width: 100%;
  padding: 14px 14px 12px;
  border: 1px solid rgba(106, 117, 132, 0.14);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 18px 45px rgba(29, 39, 52, 0.05);
}

.canvas-card__header,
.details-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.canvas-card__header p,
.canvas-card p {
  margin: 0;
  color: #65707f;
  font-size: 14px;
}

.canvas-card__header {
  margin-bottom: 10px;
}

.canvas-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.details-pane {
  display: grid;
  gap: 14px;
}

.details-card,
.log-card {
  padding: 14px 14px 12px;
}

.details-actions {
  color: #9ca6b2;
  font-size: 13px;
}

.details-actions .danger {
  color: #e34b4b;
}

.detail-list {
  display: grid;
  gap: 8px;
  margin: 16px 0 0;
}

.detail-list div {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 10px;
}

.detail-list dd.status.completed {
  color: #28a745;
  font-weight: 600;
}

.log-card h3 {
  margin: 0 0 14px;
  font-size: 15px;
  color: #20262e;
}

.log-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
}

.log-card li {
  display: grid;
  grid-template-columns: 54px 8px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
}

.log-bullet {
  width: 7px;
  height: 7px;
  margin-top: 5px;
  border-radius: 50%;
}

.log-message {
  color: #2b333d;
  font-size: 13px;
  line-height: 1.35;
}

.canvas-card__status-row {
  flex-wrap: wrap;
  margin-top: 14px;
}

@media (max-width: 1180px) {
  .workspace-grid {
    grid-template-columns: 1fr;
  }

  .details-pane {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .details-pane {
    grid-template-columns: 1fr;
  }

  .canvas-stage {
    min-height: 400px;
  }
}

@media (max-width: 640px) {
  .dashboard-shell {
    padding: 12px;
  }

  .tab-strip {
    width: 100%;
    justify-content: space-between;
  }

  .tab-button {
    width: 100%;
  }

  .summary-grid {
    grid-template-columns: 1fr;
  }

  .detail-list div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
