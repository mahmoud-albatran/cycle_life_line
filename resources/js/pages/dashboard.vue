<template>

<AdminLayout>
     <!-- Main Content -->
    <main class="flex-1 px-10 py-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div class="text-xl font-semibold text-[#2C3A4B] bg-[#DEF2FF] px-4 py-2 rounded-lg">Welcome</div>
        <div class="flex items-center space-x-4">

          <div class="flex items-center border px-4 py-1 rounded-full">
            <span class="text-xl mr-1">👤</span>
            <span class="text-[#2C3E50] font-semibold">{{username}}</span>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div v-if="!loadingStatistics">
        <div class="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div v-if="organizations" class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF]  rounded-full p-3 mb-2">
             <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M11 6h2v2h-2zM15 6h2v2h-2zM15 10.03h2V12h-2zM15 14h2v2h-2zM7 15h2v2H7z"></path><path d="M3 16v5c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v5.59L2.29 14.3c-.29.29-.37.72-.22 1.09s.52.62.92.62Zm8 4H5v-5.59l3-3 3 3zm8-16v16h-6v-4a1.002 1.002 0 0 0 .7-1.71L8.99 9.58V3.99h10Z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3E50]">Total Organizations</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3E50]">{{organizations}}</div>
        </div>
        <div v-if="items" class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
             <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m15.71 5.29-3-3a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41ZM12 7.58l-1.59-1.59L12 4.4l1.59 1.59zM11.29 14.29l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0ZM13.58 18l-1.59 1.59L10.4 18l1.59-1.59zM18.71 8.29a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3ZM18 13.58l-1.59-1.59L18 10.4l1.59 1.59zM6 16c.26 0 .51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29Zm0-5.59L7.59 12 6 13.59 4.41 12z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3E50]">Total items</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3E50]">{{items}}</div>
        </div>
        <div v-if="employees" class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
            <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m10,13h-2c-2.76,0-5,2.24-5,5v1c0,.55.45,1,1,1h10c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Zm-5,5c0-1.65,1.35-3,3-3h2c1.65,0,3,1.35,3,3H5Z"></path><path d="m12.73,6.51c-.08-.22-.19-.42-.3-.62,0,0,0,0,0-.01-.69-1.14-1.93-1.89-3.42-1.89-2.28,0-4,1.72-4,4s1.72,4,4,4c1.49,0,2.73-.74,3.42-1.89,0,0,0,0,0-.01.12-.2.22-.4.3-.62.02-.06.03-.12.05-.18.06-.17.11-.34.15-.52.05-.25.07-.51.07-.78s-.03-.53-.07-.78c-.03-.18-.09-.35-.15-.52-.02-.06-.03-.12-.05-.18Zm-3.73,3.49c-1.18,0-2-.82-2-2s.82-2,2-2,2,.82,2,2-.82,2-2,2Z"></path><path d="m15,10c-.11,0-.22-.01-.33-.03-.22.66-.56,1.27-.98,1.81.41.13.84.22,1.31.22,2.28,0,4-1.72,4-4s-1.72-4-4-4c-.47,0-.9.09-1.31.22.43.53.76,1.14.98,1.81.11-.01.21-.03.33-.03,1.18,0,2,.82,2,2s-.82,2-2,2Z"></path><path d="m16,13h-1.11c.6.58,1.08,1.27,1.44,2.03,1.5.17,2.67,1.43,2.67,2.97h-2v1c0,.35-.07.69-.18,1h3.18c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3E50]">Total employees</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3E50]">{{employees}}</div>
        </div>
        <div class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
            <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M21 11h-3V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v13c0 1.65 1.35 3 3 3h14c1.65 0 3-1.35 3-3v-6c0-.55-.45-1-1-1M5 19c-.55 0-1-.45-1-1V5h12v13a3 3 0 0 0 .17 1zm15-1c0 .55-.45 1-1 1s-1-.45-1-1v-5h2z"></path><path d="M6 7h8v2H6zM6 11h8v2H6zM11 15h3v2h-3z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3E50]">Addition vouchers</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3E50]">{{ additions }}</div>
        </div>
        <div class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
             <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M7 11c2.21 0 4-1.79 4-4S9.21 3 7 3 3 4.79 3 7s1.79 4 4 4m0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2M17 3c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2M7 21c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2M18 13h-2v3h-3v2h3v3h2v-3h3v-2h-3z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3E50]">Total Disbursement vouchers</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3E50]">{{ disbursements }}</div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-6 mb-6">
        <div class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
            <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
                fill="currentColor" viewBox="0 0 24 24" >
                <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M5 19V5h14v14z"></path><path d="M7 7h10v2H7zM7 11h10v2H7zM7 15h10v2H7z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">categories Quantities</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">{{categories}}</div>
        </div>
        <div v-if="warehouses" class="bg-white rounded-2xl shadow hover:shadow-2xl p-6 flex flex-col items-center">
          <div class="bg-[#CDEBFF] rounded-full p-3 mb-2">
            <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" class=""
                fill="currentColor" viewBox="0 0 24 24" >
                <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path d="m12,3C6.49,3,2,7.49,2,13v6c0,1.1.9,2,2,2h16c1.1,0,2-.9,2-2v-6c0-5.51-4.49-10-10-10Zm4,12h-8v-2h8v2Zm-8,4v-2h8v2h-8Zm12,0h-2v-6c0-1.1-.9-2-2-2h-8c-1.1,0-2,.9-2,2v6h-2v-6c0-4.41,3.59-8,8-8s8,3.59,8,8v6Z"></path>
            </svg>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Warehouse Quantities</div>
          <div class="text-3xl font-semibold mt-2 text-[#2C3A4B]">{{warehouses}}</div>
        </div>
      </div>
      </div>
      <div v-else v-loading="fullscreenLoading">

      </div>


      <!-- Chart Section -->
      <div class="bg-white rounded-xl shadow p-8 w-full">
        <div class="flex items-center justify-center w-full space-x-6 sm:space-x-16 mb-4 overflow-x-auto">
          <button class="text-[#2C3A4B] font-semibold">Today</button>
          <button class="bg-[#eaf6ff] text-[#2C3A4B] font-semibold px-4 py-1 rounded-lg">Weekly</button>
          <button class="text-[#2C3A4B] font-semibold">Monthly</button>
          <button class="text-[#2C3A4B] font-semibold">Half year</button>
          <button class="text-[#2C3A4B] font-semibold">Yearly</button>
        </div>
        <div>
          <div class="text-sm text-gray-500 mb-2">Number of Received and Distributed Shipments</div>
          <div class="flex w-full items-end justify-evenly h-40 space-x-6">
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-24 rounded"></div>
              <div class="text-xs mt-2">01 May</div>
            </div>
            <div class="flex flex-col items-center">
              <!-- <div class="bg-[#7ecbff] w-10 h-24 rounded"></div> -->
              <div class="text-xs mt-2">02 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-12 rounded"></div>
              <div class="text-xs mt-2">03 May</div>
            </div>
            <div class="flex flex-col items-center">
              <!-- <div class="bg-[#7ecbff] w-10 h-12 rounded"></div> -->
              <div class="text-xs mt-2">04 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-30 rounded"></div>
              <div class="text-xs mt-2">05 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-18 rounded"></div>
              <div class="text-xs mt-2">06 May</div>
            </div>
          </div>
          <div class="text-center mt-4 text-gray-600 font-medium">(Statistical Analytics)</div>
        </div>
      </div>
    </main>
</AdminLayout>

</template>

<script setup>
import AdminLayout from '../layouts/AdminLayout.vue';
import { storeToRefs } from 'pinia';
import { DashboardStore } from '../stores/dashboard';
import { ref } from 'vue';
const { loadingStatistics, organizations, warehouses, additions, disbursements, categories, items, employees } = storeToRefs(DashboardStore())
const { showStatistics } = DashboardStore()
showStatistics()

const fullscreenLoading = ref(true)
const username = JSON.parse(localStorage.getItem('auth'))?.name


</script>

<style scoped>

</style>
