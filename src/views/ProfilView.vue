<script setup>
const pengguna = {
  nama: 'Admin Laboratorium',
  peran: 'Administrator',
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Profil Pengguna</h1>
        <p>Informasi akun pengguna SIPINLAB.</p>
      </div>
    </div>

    <div class="card">
      <h2>{{ pengguna.nama }}</h2>
      <p class="text-muted">Peran: {{ pengguna.peran }}</p>
    </div>
  </div>
</template>
