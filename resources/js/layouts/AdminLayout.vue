<template>
    <div class="antialiased bg-gray-50 dark:bg-gray-900">

        <!-- navbar start -->
        <Navbar  />
        <!-- end -->



      <!-- Sidebar start -->
        <Sidebar  />
      <!-- end -->

      <main class="p-4 md:ml-64 pt-20 min-h-screen">
        <slot />
      </main>
    </div>
  </template>

<script setup>
import { onMounted, ref } from 'vue'
import Navbar from './Navbar.vue'
import Sidebar from './Sidebar.vue'
import { initFlowbite } from 'flowbite'
// initialize components based on data attribute selectors

onMounted(() => {
    initFlowbite();
})


const toogle = ref(false)

</script>

<style>
</style>


