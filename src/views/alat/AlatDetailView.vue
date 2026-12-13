<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAlatById } from '@/services/alatService'
import api from '@/services/api'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'

const route = useRoute()
const router = useRouter()

const alat = ref(null)
const riwayat = ref([])
const memuat = ref(true)
const memuatRiwayat = ref(false)
const error = ref('')

async function muatDetail() {
  memuat.value = true
  error.value = ''

  try {
    alat.value = await getAlatById(route.params.id)
    await muatRiwayat()
  } catch (err) {
    error.value = err.response?.data?.message || 'Gagal memuat detail alat.'
  } finally {
    memuat.value = false
  }
}

async function muatRiwayat() {
  if (!alat.value) return

  memuatRiwayat.value = true

  try {
    const { data } = await api.get('/peminjaman', {
      params: {
        search: alat.value.kode,
        per_page: 100,
      },
    })

    riwayat.value = data.data || []
  } catch (err) {
    riwayat.value = []
    error.value = err.response?.data?.message || 'Gagal memuat riwayat peminjaman.'
  } finally {
    memuatRiwayat.value = false
  }
}

function formatTanggal(tanggal) {
  if (!tanggal) return '-'

  return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function formatKondisi(kondisi) {
  if (!kondisi) return '-'
  return kondisi.charAt(0).toUpperCase() + kondisi.slice(1)
}

onMounted(muatDetail)
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Detail Alat</h1>
        <p>Informasi lengkap dan riwayat peminjaman alat.</p>
      </div>

      <BaseButton variant="secondary" @click="router.push({ name: 'alat' })">
        Kembali
      </BaseButton>
    </div>

    <div v-if="memuat" class="card text-muted">
      Memuat detail alat...
    </div>

    <div v-else-if="error && !alat" class="card error-message">
      {{ error }}
    </div>

    <template v-else-if="alat">
      <section class="card detail-card">
        <h2>Informasi Alat</h2>

        <div class="detail-grid">
          <div>
            <span class="detail-label">Kode Alat</span>
            <strong>{{ alat.kode }}</strong>
          </div>

          <div>
            <span class="detail-label">Nama Alat</span>
            <strong>{{ alat.nama }}</strong>
          </div>

          <div>
            <span class="detail-label">Kategori</span>
            <strong>{{ alat.kategori?.nama || '-' }}</strong>
          </div>

          <div>
            <span class="detail-label">Merek</span>
            <strong>{{ alat.merek || '-' }}</strong>
          </div>

          <div>
            <span class="detail-label">Lokasi</span>
            <strong>{{ alat.lokasi || '-' }}</strong>
          </div>

          <div>
            <span class="detail-label">Kondisi</span>
            <strong>{{ formatKondisi(alat.kondisi) }}</strong>
          </div>

          <div>
            <span class="detail-label">Jumlah Total</span>
            <strong>{{ alat.jumlah_total }} unit</strong>
          </div>

          <div>
            <span class="detail-label">Jumlah Tersedia</span>
            <strong>{{ alat.jumlah_tersedia }} unit</strong>
          </div>

          <div class="detail-full">
            <span class="detail-label">Keterangan</span>
            <p>{{ alat.keterangan || '-' }}</p>
          </div>
        </div>
      </section>

      <section class="card history-card">
        <div class="section-heading">
          <div>
            <h2>Riwayat Peminjaman</h2>
            <p class="text-muted">Daftar peminjaman untuk alat ini.</p>
          </div>
          <span class="history-count">{{ riwayat.length }} transaksi</span>
        </div>

        <p v-if="memuatRiwayat" class="text-muted">
          Memuat riwayat peminjaman...
        </p>

        <div v-else-if="riwayat.length === 0" class="empty-history">
          Belum ada riwayat peminjaman untuk alat ini.
        </div>

        <div v-else class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode Peminjaman</th>
                <th>Peminjam</th>
                <th>NIM</th>
                <th>Jumlah</th>
                <th>Tanggal Pinjam</th>
                <th>Rencana Kembali</th>
                <th>Tanggal Kembali</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="item in riwayat" :key="item.id">
                <td>{{ item.kode }}</td>
                <td>{{ item.nama_peminjam }}</td>
                <td>{{ item.nim }}</td>
                <td>{{ item.jumlah }} unit</td>
                <td>{{ formatTanggal(item.tanggal_pinjam) }}</td>
                <td>{{ formatTanggal(item.tanggal_kembali_rencana) }}</td>
                <td>{{ formatTanggal(item.tanggal_kembali) }}</td>
                <td>
                  <StatusBadge :status="item.status" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.detail-card,
.history-card {
  margin-bottom: 20px;
}

.detail-card h2,
.history-card h2 {
  margin: 0;
  font-size: var(--font-size-lg);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  margin-top: 24px;
}

.detail-grid > div {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.detail-label {
  color: var(--color-muted);
  font-size: var(--font-size-sm);
}

.detail-full {
  grid-column: 1 / -1;
}

.detail-full p {
  margin: 0;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.section-heading p {
  margin: 6px 0 0;
}

.history-count {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
}

.empty-history {
  padding: 28px;
  text-align: center;
  color: var(--color-muted);
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}

th,
td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

th {
  font-size: var(--font-size-sm);
  color: var(--color-muted);
}

.error-message {
  color: var(--color-danger, #dc2626);
}

@media (max-width: 640px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .detail-full {
    grid-column: auto;
  }
}
</style>
