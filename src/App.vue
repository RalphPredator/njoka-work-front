<script setup>
import { RouterView } from 'vue-router'
import TheNavBar from '@/components/layouts/TheNavBar.vue'
import TheFooter from '@/components/layouts/TheFooter.vue'
import TheToast from '@/components/TheToast.vue';
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 selection:bg-red-100 selection:text-red-700">
    <TheNavBar />

    <TheToast />

    <RouterView />

    <TheFooter />
  </div>
</template>

<style scoped></style>
