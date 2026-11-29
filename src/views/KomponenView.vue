<script setup>
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import StatCard from '@/components/base/StatCard.vue'

const nama = ref('')
const email = ref('')
</script>

<template>
  <main class="showcase">
    <header class="header">
      <p class="eyebrow">SIPINLAB DESIGN SYSTEM</p>
      <h1>Komponen UI</h1>
      <p class="deskripsi">
        Kumpulan komponen dasar yang digunakan dalam aplikasi SIPINLAB.
      </p>
    </header>

    <section class="bagian">
      <h2>01. BaseButton</h2>
      <p class="keterangan">Variasi tombol berdasarkan fungsi dan tampilannya.</p>

      <div class="contoh">
        <div class="item">
          <BaseButton variant="primary">Primary</BaseButton>
          <span>Primary</span>
        </div>
        <div class="item">
          <BaseButton variant="secondary">Secondary</BaseButton>
          <span>Secondary</span>
        </div>
        <div class="item">
          <BaseButton variant="danger">Danger</BaseButton>
          <span>Danger</span>
        </div>
        <div class="item">
          <BaseButton variant="ghost">Ghost</BaseButton>
          <span>Ghost</span>
        </div>
      </div>

      <h3>Ukuran tombol</h3>
      <div class="contoh">
        <BaseButton size="md">Medium</BaseButton>
        <BaseButton size="sm">Small</BaseButton>
        <BaseButton disabled>Disabled</BaseButton>
      </div>
    </section>

    <section class="bagian">
      <h2>02. BaseInput</h2>
      <p class="keterangan">Contoh input normal dan input dengan pesan galat.</p>

      <div class="input-grid">
        <div>
          <BaseInput
            v-model="nama"
            label="Nama Lengkap"
            placeholder="Masukkan nama lengkap"
            hint="Masukkan nama sesuai identitas."
          />
          <span class="caption">Normal</span>
        </div>

        <div>
          <BaseInput
            v-model="email"
            label="Alamat Email"
            placeholder="nama@email.com"
            error="Format email tidak valid."
          />
          <span class="caption">Galat (Error)</span>
        </div>
      </div>
    </section>

    <section class="bagian">
      <h2>03. StatusBadge</h2>
      <p class="keterangan">Label untuk menunjukkan kondisi dan status data.</p>

      <div class="contoh badge-list">
        <div class="item">
          <StatusBadge value="baik" />
          <span>Baik</span>
        </div>
        <div class="item">
          <StatusBadge value="rusak_ringan" />
          <span>Rusak Ringan</span>
        </div>
        <div class="item">
          <StatusBadge value="rusak_berat" />
          <span>Rusak Berat</span>
        </div>
        <div class="item">
          <StatusBadge value="dipinjam" />
          <span>Dipinjam</span>
        </div>
        <div class="item">
          <StatusBadge value="dikembalikan" />
          <span>Dikembalikan</span>
        </div>
        <div class="item">
          <StatusBadge value="terlambat" />
          <span>Terlambat</span>
        </div>
      </div>
    </section>

    <section class="bagian">
      <h2>04. StatCard</h2>
      <p class="keterangan">Kartu ringkasan untuk menampilkan informasi statistik.</p>

      <div class="stat-grid">
        <StatCard
          label="Total Alat"
          :value="128"
          icon="▣"
          tone="primary"
          note="Seluruh alat laboratorium"
        />
        <StatCard
          label="Kondisi Baik"
          :value="105"
          icon="✓"
          tone="success"
          note="Alat siap digunakan"
        />
        <StatCard
          label="Rusak Ringan"
          :value="15"
          icon="!"
          tone="warning"
          note="Memerlukan pemeriksaan"
        />
        <StatCard
          label="Rusak Berat"
          :value="8"
          icon="×"
          tone="danger"
          note="Memerlukan perbaikan"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.showcase {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 24px 48px;
}

.header {
  margin-bottom: 32px;
}

.eyebrow {
  color: var(--color-primary);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 1.5px;
}

h1 {
  margin: 8px 0;
  font-size: 32px;
  color: var(--color-text);
}

.deskripsi,
.keterangan {
  color: var(--color-text-muted);
}

.bagian {
  margin-bottom: 24px;
  padding: 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.bagian h2 {
  margin: 0 0 8px;
  font-size: 20px;
  color: var(--color-text);
}

.bagian h3 {
  margin: 24px 0 12px;
  font-size: 15px;
}

.contoh {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}

.item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.item > span,
.caption {
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.input-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 20px;
}

.caption {
  display: inline-block;
  margin-top: 8px;
}

.badge-list {
  gap: 24px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 20px;
}

@media (max-width: 700px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .input-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 420px) {
  .stat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
