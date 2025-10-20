<template>
  <div class="flex h-screen bg-gray-100">


    <!-- Main Content -->
    <main class="flex-1 px-10 py-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div class="text-xl font-semibold text-[#2C3A4B] bg-[#eaf6ff] px-4 py-2 rounded-lg">Welcome</div>
        <div class="flex items-center space-x-4">
          <button class="relative">
            <span class="text-2xl">🔔</span>
            <span class="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div class="flex items-center border px-3 py-1 rounded-full">
            <span class="text-xl mr-2">👤</span>
            <span class="text-[#2C3A4B] font-semibold">User Name</span>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-3 gap-6 mb-6">
        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <div class="bg-[#eaf6ff] rounded-full p-3 mb-2">
            <span class="text-3xl text-[#2C3A4B]">📷</span>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Total Disbursement Request</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">10</div>
        </div>
        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <div class="bg-[#eaf6ff] rounded-full p-3 mb-2">
            <span class="text-3xl text-[#2C3A4B]">📍</span>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Active points</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">2</div>
        </div>
        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <div class="bg-[#eaf6ff] rounded-full p-3 mb-2">
            <span class="text-3xl text-[#2C3A4B]">➕</span>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Total Addition vouchers</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">5</div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-6 mb-6">
        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <div class="bg-[#eaf6ff] rounded-full p-3 mb-2">
            <span class="text-3xl text-[#2C3A4B]">📦</span>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Quantity issued</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">2500</div>
        </div>
        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <div class="bg-[#eaf6ff] rounded-full p-3 mb-2">
            <span class="text-3xl text-[#2C3A4B]">🏬</span>
          </div>
          <div class="text-lg font-medium text-[#2C3A4B]">Warehouse Quantities</div>
          <div class="text-3xl font-bold mt-2 text-[#2C3A4B]">120000</div>
        </div>
      </div>

      <!-- Chart Section -->
      <div class="bg-white rounded-xl shadow p-8">
        <div class="flex space-x-6 mb-4">
          <button class="text-[#2C3A4B] font-semibold">Today</button>
          <button class="bg-[#eaf6ff] text-[#2C3A4B] font-semibold px-4 py-1 rounded-lg">Weekly</button>
          <button class="text-[#2C3A4B] font-semibold">Monthly</button>
          <button class="text-[#2C3A4B] font-semibold">Half year</button>
          <button class="text-[#2C3A4B] font-semibold">Yearly</button>
        </div>
        <div>
          <div class="text-sm text-gray-500 mb-2">Number of Received and Distributed Shipments</div>
          <!-- رسم بياني بسيط -->
          <div class="flex items-end h-40 space-x-6">
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-24 rounded"></div>
              <div class="text-xs mt-2">01 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-6 rounded"></div>
              <div class="text-xs mt-2">03 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-4 rounded"></div>
              <div class="text-xs mt-2">05 May</div>
            </div>
            <div class="flex flex-col items-center">
              <div class="bg-[#7ecbff] w-10 h-12 rounded"></div>
              <div class="text-xs mt-2">06 May</div>
            </div>
          </div>
          <div class="text-center mt-4 text-gray-600 font-medium">(Statistical Analytics)</div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
// لا يوجد منطق ديناميكي حالياً
</script>

<style scoped>
/* يمكنك إضافة أي تخصيصات إضافية هنا */
</style>
