<script setup>
import AdminLayout from '../../layouts/AdminLayout.vue';
import { storeToRefs } from 'pinia'
import { DisbursementvoucherStore } from '../../stores/disbursementvoucher';
// import { onMounted } from 'vue';
const { Vouchers, loadingVouchers, search, filterStatus, fillterType, name, quantity, notes, employee_id, status, organization_id, warehouse_id, warehouse, organization, employees, dialogDelete } = storeToRefs(DisbursementvoucherStore())
const { showVoucher, AddVoucher, getEmployees, opendeletemodel, deleteDisbursementVoucher, getWarehouse, resetFormData } = DisbursementvoucherStore()
showVoucher()
getWarehouse()
resetFormData()
getEmployees()

// onMounted(() => {

//     fillterType.value = 'Addition';
// })
</script>

<template>
    <AdminLayout>

        <div class="mt-5 mx-auto px-4 lg:px-12">



        <div class="bg-white p-16 shadow-md rounded-md m-5">
            <!-- form start -->

            <h2 class="text-4xl font-bold mb-4 text-[#2C3E50]">Disbursement Voucher</h2>

            <form class="mx-auto" @submit.prevent="AddVoucher()">

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div class="relative z-0 w-full mb-5 group">
                        <input
                            v-model="name"
                            type="text"
                            name="floating_name"
                            id="floating_name"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=" "
                            required
                        />
                        <label
                            for="floating_name"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >truck number</label
                        >
                    </div>
                    <!-- <div class="relative z-0 w-full mb-5 group">
                        <input
                            disabled
                            type="number"
                            name="floating_Quantity"
                            id="floating_Quantity"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=" "
                            required
                        />
                        <label
                            for="floating_Quantity"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >Quantity</label
                        >
                    </div> -->

                    <div class="relative z-0 w-full mb-5 group">
                        <input
                            v-model="notes"
                            type="text"
                            name="floating_notes"
                            id="floating_notes"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=""
                            required
                        />
                        <label
                            for="floating_notes"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >notes</label
                        >
                        </div>
                    <!-- <div class="relative z-0 w-full mb-5 group">
                        <input
                            v-model="recipient_id"
                            type="text"
                            name="floating_recipient_id"
                            id="floating_recipient_id"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=""
                            required
                        />
                        <label
                            for="floating_recipient_id"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >Recipient ID</label
                        >
                    </div> -->
                    <!-- <div class="relative z-0 w-full mb-5 group">
                        <input
                            v-model="recipient_name"
                            type="text"
                            name="recipient_name"
                            id="floating_recipient_name"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=" "
                            required
                        />
                        <label
                            for="floating_recipient_name"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >Recipient Name</label
                        >
                    </div> -->
                    <!-- <div class="relative z-0 w-full mb-5 group">
                        <input
                            v-model="recipient_mobile"
                            type="text"
                            name="recipient_mobile"
                            id="floating_recipient_mobile"
                            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=" "
                            required
                        />
                        <label
                            for="floating_recipient_mobile"
                            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >Recipient Mobile</label
                        >
                    </div> -->
                </div>


<!-- status and type -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div class="relative z-0 w-full mb-5 group">
                        <label
                            for="employee"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >employee</label
                        >
                        <select
                            id="employee"
                            v-model="employee_id"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        >

                            <option v-for="employee in employees" :value="employee.id">{{employee.name}}</option>

                        </select>
                    </div>
                    <!-- <div class="relative z-0 w-full mb-5 group">
                        <label
                            for="Status"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >Status Voucher</label
                        >
                        <select
                            id="Status"
                            v-model="status"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        >

                            <option value="Approvad">Approvad</option>
                            <option value="NotApproved">Not Approved</option>
                            <option value="OnHold">On Hold</option>

                        </select>
                    </div> -->

                    <div class="relative z-0 w-full mb-5 group">
                        <label
                            for="countries"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >Organization</label
                        >
                        <select
                            id="countries"
                            v-model="organization_id"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        >

                            <option :value="organization.id">{{organization.name}}</option>
                        </select>
                    </div>
                </div>


<!-- warehouse -->
                <div class="grid grid-cols-1 gap-4">

                    <div class="relative z-0 w-full mb-5 group">
                        <label
                            for="countries"
                            class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                            >Warehouse</label
                        >
                        <select
                            id="countries"
                            v-model="warehouse_id"
                            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        >
                            <!-- <option
                            v-for="team in teams"
                            :key="team.id"
                            :value="team.id"
                            >
                            {{ team.name }}
                            </option> -->
                            <option :value="warehouse.id">{{warehouse.name}}</option>

                        </select>
                    </div>
                </div>







                <!-- end -->


                <button
                type="submit"
                class="text-white bg-blue-700 hover:bg-[#2C3E50] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                submit
                </button>
            </form>

        <!-- form end -->
        </div>




        <div class="mx-auto px-4 lg:px-12">
            <!-- Start coding here -->
            <div
                class="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden"
            >
                <div
                class="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4"
                >
                <div class="w-full md:w-1/2">
                    <form class="flex items-center">
                    <label for="simple-search" class="sr-only">Search</label>
                    <div class="relative w-full">
                        <div
                        class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"
                        >
                        <svg
                            aria-hidden="true"
                            class="w-5 h-5 text-gray-500 dark:text-gray-400"
                            fill="currentColor"
                            viewbox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                            fill-rule="evenodd"
                            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                            clip-rule="evenodd"
                            />
                        </svg>
                        </div>
                        <input
                        type="text"
                        id="simple-search" @keydown="showVoucher()" v-model="search"
                        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                        placeholder="Search"
                        required=""
                        />
                    </div>
                    </form>
                </div>
                <div
                    class="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0"
                >

                   <!-- <el-dropdown split-button type="primary">
                        {{filterStatus}}
                        <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click.prevent="filterStatus = 'All'">All</el-dropdown-item>
                            <el-dropdown-item @click.prevent="filterStatus = 'NotApproved'">Not Approved</el-dropdown-item>
                            <el-dropdown-item @click.prevent="filterStatus = 'Approved'">Approved</el-dropdown-item>
                            <el-dropdown-item @click.prevent="filterStatus = 'OnHold'">OnHold</el-dropdown-item>
                        </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                   <el-dropdown split-button type="primary">
                        {{fillterType}}
                        <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click.prevent="fillterType = 'All'">All</el-dropdown-item>
                            <el-dropdown-item @click.prevent="fillterType = 'Addition'">Addition</el-dropdown-item>
                            <el-dropdown-item @click.prevent="fillterType = 'Disbursement'">Disbursement</el-dropdown-item>
                        </el-dropdown-menu>
                        </template>
                    </el-dropdown> -->
                    <!-- <button
                    type="button"
                    @click="showVoucher()"
                    class="flex cursor-pointer items-center justify-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-sm text-sm px-4 py-1"
                    >
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>

                    Reloading data
                    </button> -->
                    <button
                        type="button"
                        @click="showVoucher()"
                        class="flex items-center min-w-40 border border-[#2C3E50] hover:bg-[#2C3E50] focus:ring-4 px-2 py-1 focus:ring-blue-300 rounded-full text-sm text-[#2C3E50] hover:text-white cursor-pointer font-semibold"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                        </svg>
                        <span class=" mx-auto">Reloading data</span>
                    </button>
                </div>
                </div>
                <div class="overflow-x-auto">
                <table
                    class="w-full text-sm text-left text-gray-500 dark:text-gray-400"
                >
                    <thead
                    class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
                    >
                    <tr>
                        <th scope="col" class="px-4 py-3">truck number</th>
                        <th scope="col" class="px-4 py-3">Quantity</th>
                        <th scope="col" class="px-4 py-3">notes</th>
                        <th scope="col" class="px-4 py-3">recipient_id</th>
                        <th scope="col" class="px-4 py-3">Items count</th>
                        <!-- <th scope="col" class="px-4 py-3">Status</th> -->
                        <th scope="col" class="px-4 py-3">Setting</th>
                    </tr>
                    </thead>

                    <tbody v-if="!loadingVouchers">
                    <tr
                        v-for="(order, index) in Vouchers.data"
                        :key="order.id"
                        class="border-b dark:border-gray-700"
                    >
                        <th
                        scope="row"
                        class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                        >
                        {{ order.name }}
                        </th>
                        <td class="px-4 py-3">{{ order.quantity }}</td>
                        <td class="px-4 py-3">{{ order.notes }}</td>
                        <td class="px-4 py-3">{{ order.employee.name }}</td>
                        <td class="px-4 py-3">
                            <!-- <el-button type="success" class="text-sm" round>{{order.disbursement_items_count}}</el-button> -->
                            <div class="bg-[#CFE4E7] w-fit p-3 rounded-full">{{order.disbursement_items_count}}</div>


                            <!-- {{ order.type }} -->
                        </td>
                        <!-- <td class="px-4 py-3">
                            <el-button v-if="order.status == 'OnHold'"
                                key="danger"
                                type="danger"
                                text
                                >
                                {{ order.status }}
                            </el-button>
                            <el-button v-if="order.status == 'Approvad'"
                                key="info"
                                type="info"
                                text
                                >
                                {{ order.status }}
                            </el-button>
                        </td> -->

                        <td class="px-4 py-3 flex items-center justify-start">

                            <RouterLink :to="'/disbursement-voucher/'+order.id"
                                class="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>

                            </RouterLink>
                            <button @click="opendeletemodel(order)"
                            href="#"
                            class="block cursor-pointer py-2 px-4 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-red-700">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                </svg>
                            </button>




                        </td>
                    </tr>
                    </tbody>

                    <tbody v-else>
                        <!-- <div v-loading.fullscreen.lock="fullscreenLoading"></div> -->
                        <tr>
                            <td colspan="5">

                                <el-table v-loading="fullscreenLoading" style="width: 100%">

                                </el-table>

                            </td>
                        </tr>
                    </tbody>
                </table>
                </div>
                <nav
                class="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0 p-4"
                aria-label="Table navigation"
                >
                <div class="flex">
                    <div v-for="link in Vouchers.links" :key="link" class="" >
                        <div v-if="link.url != null">

                            <a :class="{'bg-gray-200' : link.label == Vouchers.current_page}" :href="link.url" @click.prevent="showVoucher(link.page)" class="rounded-md p-3 border border-gray-200 m-1" v-html="link.label"></a>
                        </div>
                    </div>
                </div>
                </nav>
            </div>
        </div>


      <!-- Start coding here -->

        <!-- <AdditionVoucher /> -->



        </div>




            <el-dialog
    v-model="dialogDelete"
    title="Delete Disbursement Voucher"
    width="500"
    :before-close="handleClose"
  >
    <span class="text-lg text-[#2C3E50]">are you sure you want to delete this Disbursement Voucher ?</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDelete = false">No</el-button>
        <el-button type="primary" @click="deleteDisbursementVoucher()">
          Yes
        </el-button>
      </div>
    </template>
  </el-dialog>




    </AdminLayout>

</template>



<style lang="scss" scoped>

</style>
