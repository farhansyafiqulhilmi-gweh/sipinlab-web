<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Konfirmasi',
  },
  message: {
    type: String,
    default: 'Apakah Anda yakin ingin melanjutkan?',
  },
  confirmText: {
    type: String,
    default: 'Ya, Lanjutkan',
  },
  cancelText: {
    type: String,
    default: 'Batal',
  },
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="dialog-overlay"
      @click.self="emit('cancel')"
    >
      <section
        class="dialog"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <h2>{{ title }}</h2>
        <p>{{ message }}</p>

        <div class="dialog-actions">
          <BaseButton
            variant="secondary"
            @click="emit('cancel')"
          >
            {{ cancelText }}
          </BaseButton>

          <BaseButton
            variant="danger"
            @click="emit('confirm')"
          >
            {{ confirmText }}
          </BaseButton>
        </div>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgb(15 23 42 / 50%);
}

.dialog {
  width: 100%;
  max-width: 420px;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 12px 32px rgb(15 23 42 / 20%);
}

.dialog h2 {
  margin: 0 0 12px;
  font-size: var(--font-size-lg);
}

.dialog p {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.6;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 24px;
}
</style>
