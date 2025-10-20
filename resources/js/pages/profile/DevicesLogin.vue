<template>

<AdminLayout>
     <!-- Main Content -->
    <main class="flex-1 px-10 py-8">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div class="text-xl font-semibold text-[#2C3A4B] bg-[#eaf6ff] px-4 py-2 rounded-lg border-b">Security and login data</div>

      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-4 gap-6 mb-6">

        <div class="bg-white rounded-xl shadow p-6 flex flex-col items-start col-span-4 md:col-span-3 hover:shadow-md">

            <div>
            If necessary, you may log out of all of your other browser sessions across all of your devices. Some of your recent sessions are listed below; however, this list may not be exhaustive. If you feel your account has been compromised, you should also update your password.
            </div>


            <div class="flex mt-5 border-b">

                 <div class="bg-[#eaf6ff] rounded-md mb-6 mx-auto cursor-pointer w-16 h-16 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
                    </svg>

                </div>
                <div class="ml-5">
                    <div>{{current_token.name}}</div>
                    <div>Last active {{ dayjs(current_token.last_used_at).fromNow()}}</div>
                    <span class="text-[#21c45d]">This device</span>
                </div>
            </div>
            <div class="flex mt-5" v-for="device in devices" :key="device.id">
                <div class="flex" v-if="device.id != current_token.id">

                    <div class="bg-[#eaf6ff] rounded-md mb-6 mx-auto cursor-pointer w-16 h-16 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
                        </svg>

                    </div>
                    <div class="ml-5">
                        <div>{{device.name}}</div>
                        <div>Last active {{ dayjs(device.last_used_at).fromNow()}}</div>
                    </div>
                </div>
            </div>

            <!-- <form class="w-full" @submit.prevent="UpdateProfile()">
                <div class="grid gap-6 mb-6 md:grid-cols-2">
                    <div>
                        <label for="first_name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">First name</label>
                        <input v-model="name" type="text" id="first_name" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John" required />
                    </div>
                    <div>
                       <label for="input-group-1" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Email</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                                <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                                    <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z"/>
                                    <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z"/>
                                </svg>
                            </div>
                            <input v-model="email" type="text" id="input-group-1" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com">
                        </div>
                    </div>

                    <div>
                        <label for="phone" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone number</label>
                        <input v-model="phone_number" type="text" id="phone" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="123-45-678" required />
                    </div>
                    <div>
                        <label for="website" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Role Name</label>
                        <input type="url" id="website" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="flowbite.com" required />
                    </div>

                </div>


                <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
            </form> -->

        </div>













      </div>

    </main>
</AdminLayout>

</template>

<script setup>
import AdminLayout from '../../layouts/AdminLayout.vue';
import { storeToRefs } from 'pinia'
import { ProfileStore } from '../../stores/profile';
// import { onMounted } from 'vue';
const { devices, current_token } = storeToRefs(ProfileStore())
const {  gettokens } = ProfileStore()
gettokens()

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime"; // Import the relativeTime plugin

dayjs.extend(relativeTime); // Extend Day.js with the relativeTime plugin





// export default {
//   data() {
//     return {
//       originalDate: "2025-09-28T14:30:00Z", // Example ISO date
//     };
//   },
//   computed: {
//     humanReadableDate() {
//       // Convert the original date to a human-readable format
//       return dayjs(this.originalDate).fromNow(); // e.g., "3 days ago"
//     },
//   },
// };
</script>

<style scoped>

</style>
