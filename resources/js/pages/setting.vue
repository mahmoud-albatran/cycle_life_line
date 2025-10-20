<template>

<AdminLayout>
     <!-- Main Content -->
    <main class="flex-1 px-10 py-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div class="text-xl font-semibold text-[#2C3A4B] bg-[#eaf6ff] px-4 py-2 rounded-lg border-b">Setting</div>

      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-4 gap-6 mb-6">
        <RouterLink to="/profile" class="bg-white rounded-xl shadow p-6 flex items-center justify-between col-span-4 md:col-span-3 hover:shadow-md">
            <div class="flex items-center space-x-5">
                <div class="bg-[#eaf6ff] rounded-md p-3 mb-2">
                    <img src="/public/assets/userSetting.png" class="w-12" alt="">
                </div>
                <div class="text-lg font-medium text-[#2C3A4B]">
                    <div class="text-4xl text-[#6595FF]">User Setting</div>
                    <span class="opacity-40">profile, </span>
                    <span class="opacity-40">edit password, </span>
                    <span class="opacity-40">edit my photo</span>
                </div>
            </div>
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>

            </div>
        </RouterLink>
        <RouterLink  v-if="$root.myPermissions.includes('roles')" to="role" class="bg-white rounded-xl shadow p-6 flex items-center justify-between col-span-4 md:col-span-3 hover:shadow-md">
            <div class="flex items-center space-x-5">
                <div class="bg-[#eaf6ff] rounded-md p-3 mb-2">
                    <img src="/public/assets/rolesUsers.png" class="w-12" alt="">
                </div>
                <div class="text-lg font-medium text-[#2C3A4B]">
                    <div class="text-4xl text-[#6595FF]">Roles & Permission</div>
                    <span class="opacity-40">Roles, </span>
                    <span class="opacity-40">Permission,</span>
                    <span class="opacity-40">Access Levels</span>
                </div>
            </div>
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>

            </div>
        </RouterLink>
        <RouterLink to="login-data" class="bg-white rounded-xl shadow p-6 flex items-center justify-between col-span-4 md:col-span-3 hover:shadow-md">
            <div class="flex items-center space-x-5">
                <div class="bg-[#eaf6ff] rounded-md p-3 mb-2">
                    <img src="/public/assets/rolesUsers.png" class="w-12" alt="">
                </div>
                <div class="text-lg font-medium text-[#2C3A4B]">
                    <div class="text-4xl text-[#6595FF]">Security</div>
                    <span class="opacity-40">Devices Login</span>
                </div>
            </div>
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>

            </div>
        </RouterLink>
        <a href="" class="bg-white rounded-xl shadow p-6 flex items-center justify-between col-span-4 md:col-span-3 hover:shadow-md">
            <div class="flex items-center space-x-5">
                <div class="bg-[#eaf6ff] rounded-md p-3 mb-2">
                    <img src="/public/assets/notifications.png" class="w-12" alt="">
                </div>
                <div class="text-lg font-medium text-[#2C3A4B]">
                    <div class="text-4xl text-[#6595FF]">Notifications setting</div>
                    <span class="opacity-40">Email, </span>
                    <span class="opacity-40">phone number</span>
                </div>
            </div>
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>

            </div>
        </a>
      </div>

    </main>
</AdminLayout>

</template>

<script setup>
import AdminLayout from '../layouts/AdminLayout.vue';
</script>

<style scoped>

</style>
