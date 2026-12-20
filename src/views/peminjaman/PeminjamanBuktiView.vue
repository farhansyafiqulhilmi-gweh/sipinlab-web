<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPeminjamanById } from '@/services/peminjamanService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import BaseButton from '@/components/base/BaseButton.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'

const route = useRoute()
const router = useRouter()
const peminjaman = ref(null)
const loading = ref(true)
const galat = ref('')

async function muatBukti() {
  try {
    peminjaman.value = await getPeminjamanById(route.params.id)
  } catch (error) {
    galat.value = pesanGalat(error)
  } finally {
    loading.value = false
  }
}

function cetak() {
  window.print()
}

onMounted(muatBukti)
</script>

<template>
  <div class="bukti-page">
    <div class="no-print page-header">
      <div>
        <h1>Bukti Peminjaman</h1>
        <p>Ringkasan transaksi peminjaman alat.</p>
      </div>
      <div class="actions">
        <BaseButton variant="secondary" @click="router.back()">
          Kembali
        </BaseButton>
        <BaseButton :disabled="!peminjaman" @click="cetak">
          Cetak Bukti
        </BaseButton>
      </div>
    </div>

    <AlertMessage :message="galat" />

    <p v-if="loading">Memuat bukti peminjaman...</p>

    <section v-else-if="peminjaman" class="bukti card">
      <h2>SIPINLAB</h2>
      <h3>BUKTI PEMINJAMAN ALAT</h3>
      <hr />

      <table>
        <tbody>
          <tr><th>Kode Peminjaman</th><td>{{ peminjaman.kode }}</td></tr>
          <tr><th>Nama Peminjam</th><td>{{ peminjaman.nama_peminjam }}</td></tr>
          <tr><th>NIM</th><td>{{ peminjaman.nim }}</td></tr>
          <tr><th>Nama Alat</th><td>{{ peminjaman.alat?.nama }}</td></tr>
          <tr><th>Kode Alat</th><td>{{ peminjaman.alat?.kode }}</td></tr>
          <tr><th>Jumlah</th><td>{{ peminjaman.jumlah }} unit</td></tr>
          <tr><th>Tanggal Pinjam</th><td>{{ formatTanggal(peminjaman.tanggal_pinjam) }}</td></tr>
          <tr><th>Rencana Kembali</th><td>{{ formatTanggal(peminjaman.tanggal_kembali_rencana) }}</td></tr>
          <tr><th>Tanggal Kembali</th><td>{{ peminjaman.tanggal_kembali ? formatTanggal(peminjaman.tanggal_kembali) : '-' }}</td></tr>
          <tr><th>Status</th><td>{{ peminjaman.status }}</td></tr>
          <tr><th>Catatan</th><td>{{ peminjaman.catatan || '-' }}</td></tr>
        </tbody>
      </table>

      <div class="signature">
        <p>Petugas Laboratorium,</p>
        <br /><br /><br />
        <p>________________________</p>
        <p>{{ peminjaman.petugas?.name || '-' }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bukti {
  max-width: 760px;
  margin: 0 auto;
  padding: 32px;
}
.bukti h2,
.bukti h3 {
  text-align: center;
}
.bukti table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 24px;
}
.bukti th,
.bukti td {
  padding: 10px;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}
.bukti th {
  width: 38%;
}
.signature {
  margin-top: 40px;
  text-align: right;
}
.actions {
  display: flex;
  gap: 8px;
}
@media print {
  .no-print {
    display: none !important;
  }
  .bukti {
    max-width: none;
    margin: 0;
    padding: 0;
    border: none;
    box-shadow: none;
  }
  body {
    background: white !important;
  }
}
</style>
