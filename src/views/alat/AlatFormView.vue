<script setup>
defineProps({
  id: {
    type: String,
    default: null,
  },
})
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Form Alat</h1>
        <p>Tambah atau ubah data alat.</p>
      </div>
    </div>

    <div class="card">
      <p class="text-muted">
        Isi halaman ini dibuat pada Modul 7.
      </p>

      <p v-if="id" class="text-muted">
        ID alat: {{ id }}
      </p>
    </div>
  </div>
</template>
