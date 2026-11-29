<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, default: '' },
  tone: { type: String, default: 'primary' },
  note: { type: String, default: '' },
})
</script>

<template>
  <div class="stat-card">
    <div class="stat-header">
      <span class="stat-label">{{ label }}</span>
      <span class="stat-icon" :class="`tone-${tone}`">{{ icon }}</span>
    </div>

    <div class="stat-value">{{ value }}</div>

    <p v-if="note" class="stat-note">{{ note }}</p>
  </div>
</template>

<style scoped>
.stat-card {
  padding: var(--space-5);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.stat-label {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.stat-icon {
  font-size: 20px;
}

.stat-value {
  margin-top: var(--space-3);
  color: var(--color-text);
  font-size: var(--font-size-2xl);
  font-weight: 700;
}

.stat-note {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.tone-primary {
  color: var(--color-primary);
}
.tone-success {
  color: var(--color-success);
}
.tone-warning {
  color: var(--color-warning);
}
.tone-danger {
  color: var(--color-danger);
}
</style>
