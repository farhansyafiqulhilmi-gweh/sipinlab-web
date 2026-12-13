<!-- src/views/alat/AlatListView.vue -->
<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { deleteAlat, getAlat } from '@/services/alatService'
import { getKategori } from '@/services/kategoriService'
import { pesanGalat } from '@/utils/errors'

import AppIcon from '@/components/base/AppIcon.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import PaginationBar from '@/components/base/PaginationBar.vue'
import EmptyState from '@/components/base/EmptyState.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'
import ConfirmDialog from '@/components/base/ConfirmDialog.vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const toast = useToastStore()
const dialogHapus = ref(false)
const alatDipilih = ref(null)

const daftarAlat = ref([])
const meta = ref({ current_page: 1, last_page: 1, total: 0 })
const opsiKategori = ref([])
const loading = ref(false)
const galat = ref('')

const opsiKondisi = [
  { value: 'baik', label: 'Baik' },
  { value: 'rusak_ringan', label: 'Rusak Ringan' },
  { value: 'rusak_berat', label: 'Rusak Berat' },
]

// Parameter pencarian yang dikirim ke API
const filter = reactive({
  search: route.query.search || '',
  kategori_id: route.query.kategori_id || '',
  kondisi: '',
  page: Math.max(1, Number(route.query.page) || 1),
})

async function muatAlat() {
  loading.value = true
  galat.value = ''

  try {
    const hasil = await getAlat({ ...filter, per_page: 8 })
    daftarAlat.value = hasil.data
    meta.value = hasil.meta
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
}

async function muatKategori() {
  const kategori = await getKategori()
  opsiKategori.value = kategori.map((k) => ({
    value: k.id,
    label: k.nama,
  }))
}

// Debounce pencarian
let penunda

watch(
  () => filter.search,
  () => {
    clearTimeout(penunda)
    penunda = setTimeout(() => {
      filter.page = 1
      muatAlat()
    }, 400)
  },
)

watch(
  () => filter.kategori_id,
  () => {
    filter.page = 1
    muatAlat()
  },
)

watch(
  () => filter.kondisi,
  () => {
    filter.page = 1
    muatAlat()
  },
)

// Simpan filter ke URL
watch(
  () => [filter.search, filter.kategori_id, filter.page],
  () => {
    router.replace({
      query: {
        ...route.query,
        search: filter.search || undefined,
        kategori_id: filter.kategori_id || undefined,
        page: String(filter.page),
      },
    })
  },
)

function gantiHalaman(halaman) {
  filter.page = halaman
  muatAlat()
}

// Fungsi hapus alat
// Membuka dialog konfirmasi
function konfirmasiHapus(alat) {
  alatDipilih.value = alat
  dialogHapus.value = true
}

// Membatalkan penghapusan
function batalHapus() {
  dialogHapus.value = false
  alatDipilih.value = null
}

// Menghapus alat setelah dikonfirmasi
async function hapus() {
  if (!alatDipilih.value) return

  try {
    const hasil = await deleteAlat(alatDipilih.value.id)
    toast.success(hasil.message)
    muatAlat()
  } catch (error) {
    toast.error(pesanGalat(error))
  } finally {
    batalHapus()
  }
}

onMounted(() => {
  muatAlat()
  muatKategori()
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Data Alat</h1>
        <p>Kelola inventaris alat laboratorium.</p>
      </div>

      <BaseButton @click="router.push('/alat/tambah')">
        <AppIcon name="plus" :size="18" />
        Tambah Alat
      </BaseButton>
    </div>

    <section class="card">
      <div class="toolbar">
        <BaseInput v-model="filter.search" placeholder="Cari nama, kode, atau merek..." />

        <BaseSelect
          v-model="filter.kategori_id"
          :options="opsiKategori"
          placeholder="Semua kategori"
        />

        <BaseSelect v-model="filter.kondisi" :options="opsiKondisi" placeholder="Semua kondisi" />
      </div>

      <AlertMessage :message="galat" />

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama alat</th>
              <th>Kategori</th>
              <th>Lokasi</th>
              <th class="text-right">Tersedia</th>
              <th>Kondisi</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>

          <tbody :class="{ memuat: loading }">
            <tr v-for="alat in daftarAlat" :key="alat.id">
              <td>
                <code>{{ alat.kode }}</code>
              </td>

              <td>
                <strong>{{ alat.nama }}</strong>
                <div class="text-muted">{{ alat.merek }}</div>
              </td>

              <td>{{ alat.kategori?.nama }}</td>
              <td>{{ alat.lokasi }}</td>

              <td class="text-right">
                <strong
                  :style="{
                    color: Number(alat.jumlah_tersedia) === 0 ? 'red' : 'inherit',
                  }"
                >
                  {{ alat.jumlah_tersedia }}
                </strong>
                <span class="text-muted"> / {{ alat.jumlah_total }} </span>
              </td>

              <td>
                <StatusBadge :value="alat.kondisi" />
              </td>

              <td>
                <div class="actions">
                  <BaseButton
                    variant="secondary"
                    size="sm"
                    @click="router.push(`/alat/${alat.id}/ubah`)"
                  >
                    <AppIcon name="edit" :size="16" />
                    Ubah
                  </BaseButton>

                  <BaseButton
                    v-if="auth.isAdmin"
                    variant="danger"
                    size="sm"
                    @click="konfirmasiHapus(alat)"
                  >
                    <AppIcon name="trash" :size="16" />
                    Hapus
                  </BaseButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <EmptyState
        v-if="!loading && !galat && daftarAlat.length === 0"
        message="Coba ubah kata kunci atau filter kategori."
      />

      <PaginationBar :meta="meta" @change="gantiHalaman" />
    </section>
    <ConfirmDialog
      :show="dialogHapus"
      title="Konfirmasi Hapus Alat"
      :message="`Apakah Anda yakin ingin menghapus alat '${alatDipilih?.nama}'?`"
      confirm-text="Ya, Hapus"
      cancel-text="Batal"
      @confirm="hapus"
      @cancel="batalHapus"
    />
  </div>
</template>

<style scoped>
.memuat {
  opacity: 0.5;
}

code {
  font-size: var(--font-size-xs);
  background: var(--color-bg);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}

.actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
</style>