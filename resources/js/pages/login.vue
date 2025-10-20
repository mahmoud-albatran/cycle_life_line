<template>
    <div class="pt-16">
        <div v-if="!waitingOnVerification">
            <img src="/public/assets/logo.png" class="mx-auto" alt="">
            <h1 class="text-3xl font-semibold mb-4 text-center text-[#2C3E50]">Login to CLI System</h1>
            <form action="#" @submit.prevent="handleLogin">
                <div class="overflow-hidden shadow sm:rounded-md max-w-sm mx-auto text-left">
                    <div class="bg-white px-4 py-5 sm:p-6">
                        <!-- <div>
                                <input type="text" v-model="credentials.name" name="name" id="name" placeholder=""
                                class="mt-1 block w-full px-3 py-2 rounded-md border border-gray-300 shadow-sm focus:border-black focus:outline-none">
                        </div> -->
                        <div>
                                <input type="email" v-model="credentials.email" name="email" id="email" placeholder="Email Address"
                                class="mt-1 block w-full px-3 py-2 rounded-md border border-gray-300 shadow-sm focus:border-black focus:outline-none">
                        </div>
                         <div class="mt-4">
                           <input type="password" v-model="credentials.password" name="password" id="password" placeholder="Password"
                                class="mt-1 block w-full px-3 py-2 rounded-md border border-gray-300 shadow-sm focus:border-black focus:outline-none">
                        </div>
                    </div>
                    <div class="bg-gray-50 px-4 py-3 text-right sm:px-6">
                        <el-button v-if="loading" type="primary" loading>Logging in</el-button>
                        <button v-else type="submit" @submit.prevent="handleLogin"
                            class="inline-flex justify-center rounded-md border border-transparent bg-[#2C3E50] py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-600 focus:outline-none">Login</button>
                    </div>
                </div>
            </form>
        </div>
        <div v-else>
            <h1 class="text-3xl font-semibold mb-4 text-center">Enter the verification code</h1>
            <form action="#" @submit.prevent="handleVerification">
                <div class="overflow-hidden shadow sm:rounded-md max-w-sm mx-auto text-left">
                    <div class="bg-white px-4 py-5 sm:p-6">
                        <div>
                            <input type="text" v-maska data-maska="######" v-model="credentials.login_code" name="login_code" id="login_code" placeholder="123456"
                                class="mt-1 block w-full px-3 py-2 rounded-md border border-gray-300 shadow-sm focus:border-black focus:outline-none">
                        </div>
                    </div>
                    <div class="bg-gray-50 px-4 py-3 text-right sm:px-6">
                        <el-button v-if="loading" type="primary" loading>Under verification</el-button>
                        <button v-else type="submit" @submit.prevent="handleVerification"
                            class="inline-flex justify-center rounded-md border border-transparent bg-black py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-600 focus:outline-none">Verify</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
  import { vMaska } from "maska/vue"

import { reactive, ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router';
import { ElNotification } from 'element-plus'

const router = useRouter()

const loading = ref(false);

const credentials = reactive({
    password: null,
    login_code: null,
    device: navigator.userAgent
})

const waitingOnVerification = ref(false)

onMounted(() => {
    if (localStorage.getItem('token')) {
        router.push({
            name: 'dashboard'
        })
    }
})

const getFormattedCredentials = () => {
    return {
        // phone: credentials.phone.replaceAll(' ', '').replace('(', '').replace(')', '').replace('-', ''),
        // phone: credentials.phone.replaceAll(' ', '').replace('+', '').replaceAll('-', ''),
        email: credentials.email,
        password: credentials.password,
        login_code: credentials.login_code,
        device: credentials.device
    }
}

const handleLogin = () => {
    loading.value = true
     axios.post('api/login', getFormattedCredentials())
         .then((response) => {
             console.log(response.data)
             waitingOnVerification.value = true
             loading.value = false
             ElNotification({
              title: 'نجاح',
              message: response.data.message,
              type: 'success',
              showClose: false,
            })
         })
         .catch((error) => {
             console.error(error)
             alert(error.response.data.message)
             loading.value = false
             ElNotification({
              title: 'خطأ',
              message: error.response.data.message,
              type: 'error',
              showClose: false,
            })
         })
    console.log("logging in!")

}

const handleVerification = () => {
    loading.value = true
    axios.post('api/login/verify', getFormattedCredentials())
        .then((response) => {
            console.log(response.data) // auth token
            localStorage.setItem('token', response.data)
            loading.value = false
            router.push({
                name: 'dashboard'
            })

        })
        .catch((error) => {
            console.error(error)
            loading.value = false
            alert(error.response.data.message)
        })
}
</script>

<style scoped>

</style>
