<template>
    <AdminLayout>

    <div class="bg-white p-16 shadow-md rounded-md m-5">
          <!-- form start -->

          <h2 class="text-4xl font-bold mb-4 text-[#2C3E50] py-5">Disbursement Voucher data</h2>





            <form class="mx-auto" @submit.prevent="UpdateDisbursementVoucher()">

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


<!-- organization and warehouse -->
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
                class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                submit
                </button>
            </form>

      <!-- form end -->
    </div>


     <div class="mx-auto max-w-screen-xl px-4 lg:px-12">
      <!-- Start coding here -->
      <div
        class="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden"
      >
        <div
          class="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4"
        >
          <div class="w-full md:w-1/2">
            <!-- <form class="flex items-center">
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
                  id="simple-search" @keydown="showOrganization()" v-model="search"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Search"
                  required=""
                />
              </div>
            </form> -->
          </div>
          <div
            class="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0"
          >
            <!-- <button
              type="button"
              @click="CalculateQuantityAdditionVoucher()"
              class="flex items-center justify-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-3.5 w-3.5 mr-2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>

              Calculate the total input quantity items

            </button> -->
            <!-- <button
              type="button"
              @click="openaddmodel"
              class="flex items-center justify-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            >
              <svg
                class="h-3.5 w-3.5 mr-2"
                fill="currentColor"
                viewbox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  clip-rule="evenodd"
                  fill-rule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                />
              </svg>


              Add New Items
            </button> -->

            <button
                type="button"
                @click="openaddmodel"
                class="flex items-center min-w-40 border border-[#2C3E50] hover:bg-[#2C3E50] focus:ring-4 px-1 py-1 focus:ring-blue-300 rounded-full text-sm text-[#2C3E50] hover:text-white cursor-pointer font-semibold"
                >
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <rect width="36" height="36" fill="url(#pattern0_324_377)"/>
                <defs>
                <pattern id="pattern0_324_377" patternContentUnits="objectBoundingBox" width="1" height="1">
                <use xlink:href="#image0_324_377" transform="scale(0.00103093)"/>
                </pattern>
                <image id="image0_324_377" width="970" height="970" preserveAspectRatio="none" xlink:href="data:image/png;base64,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"/>
                </defs>
                </svg>
                <span class=" mx-auto">Add New Items</span>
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
                <th scope="col" class="px-4 py-3">name</th>
                <th scope="col" class="px-4 py-3">Disbursement Quantity</th>
                <th scope="col" class="px-4 py-3">rest of amount</th>
                <th scope="col" class="px-4 py-3">notes</th>
                <th scope="col" class="px-4 py-3">type</th>
                <th scope="col" class="px-4 py-3">item_number</th>
                <th scope="col" class="px-4 py-3">exp_date</th>
                <th scope="col" class="px-4 py-3">Setting</th>
              </tr>
            </thead>

            <tbody v-if="!loadingOrganization">
              <tr
                v-for="(order, index) in DisbursementVoucherItems"
                :key="order.id"
                class="border-b dark:border-gray-700"
              >
                <th
                  scope="row"
                  class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {{ order.item.category.name }}
                </th>
                <td class="px-4 py-3">{{ order.quantity }}</td>
                <td class="px-4 py-3">{{ order.item.result }}</td>
                <td class="px-4 py-3">{{ order.item.name }}</td>
                <td class="px-4 py-3">{{ order.item.type }}</td>
                <td class="px-4 py-3">{{ order.item.category.item_number }}</td>
                <td class="px-4 py-3">{{ order.item.exp_date }}</td>
                <td class="px-4 py-3 flex items-center justify-start">
                    <button
                        @click="openEditModel(order)"
                        class="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                        <svg width="25" height="25" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.95833 16.625H15.0417C15.9125 16.625 16.625 15.9125 16.625 15.0417V9.5H15.0417V15.0417H3.95833V3.95833H9.5V2.375H3.95833C3.0875 2.375 2.375 3.0875 2.375 3.95833V15.0417C2.375 15.9125 3.0875 16.625 3.95833 16.625Z" fill="#6595FF"/>
                        <path d="M5.54164 10.2918V12.6668C5.54164 13.1022 5.89789 13.4585 6.33331 13.4585H8.70831C8.92206 13.4585 9.11997 13.3714 9.27039 13.2289L16.3954 6.10387C16.4688 6.03063 16.527 5.94364 16.5667 5.84787C16.6065 5.7521 16.6269 5.64943 16.6269 5.54575C16.6269 5.44206 16.6065 5.3394 16.5667 5.24363C16.527 5.14786 16.4688 5.06086 16.3954 4.98762L14.0204 2.61262C13.9471 2.53923 13.8602 2.48101 13.7644 2.44128C13.6686 2.40155 13.5659 2.3811 13.4623 2.3811C13.3586 2.3811 13.2559 2.40155 13.1601 2.44128C13.0644 2.48101 12.9774 2.53923 12.9041 2.61262L5.77122 9.72971C5.69785 9.80368 5.6398 9.89141 5.6004 9.98786C5.56101 10.0843 5.54104 10.1876 5.54164 10.2918ZM13.4583 4.28304L14.7171 5.54179L13.8541 6.40471L12.5954 5.14596L13.4583 4.28304ZM7.12497 10.6164L11.4791 6.26221L12.7379 7.52096L8.38372 11.8751H7.12497V10.6164Z" fill="#6595FF"/>
                        </svg>
                    </button>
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
        <!-- <div class="flex">
            <div v-for="link in DisbursementVoucherItems.links" :key="link" class="" >
                <div v-if="link.url != null">

                    <a :class="{'bg-gray-500' : link.label == DisbursementVoucherItems.current_page}" :href="link.url" @click.prevent="showOrganization(link.page)" class="rounded-md p-3 bg-gray-200">{{link.label}}</a>
                </div>
            </div>
        </div> -->
        </nav>
      </div>
    </div>






  <el-dialog v-model="dialogVisible" :title="editMode ? 'Edit Item' : 'Add Item'" width="500">
        <!-- form start -->

        <form class="max-w-md mx-auto" @submit.prevent="editMode ? UpdateDisbursementItem() : AddDisbursementItem()">




            <div class="selectItem my-5">

                <el-dropdown>
                    <!-- <input class="el-dropdown-link">
                    from item
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                    </input> -->
                    <div>
                        <label for="item_id">from items</label>
                        <input type="text" id="item_id" class="ml-10" v-model="item_id" disabled>
                    </div>
                    <template #dropdown>
                    <el-dropdown-menu>
                            <div v-for="item in Items" :key="item.id" @click.prevent="editMode ? '' : item_id = item.id" class="bg-white shadow rounded-md m-5 text-left">
                                <el-dropdown-item class="flex flex-col text-left">
                                       <div class="border-b-2 w-full">Qyt: {{item.result}}</div>
                                       <div class="w-full">id:{{item.id}}| name:{{item.category.name}}| type:{{item.category.item_number}}| voucher number: {{ item.additionvoucher.addition_number }} </div>
                                </el-dropdown-item>

                            </div>

                    </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>

            <div class="selectDisbursementVoucher my-5">

                <el-dropdown>
                    <!-- <input class="el-dropdown-link">
                    from item
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                    </input> -->
                    <div>
                        <label for="item_id">to Bursement Voucher</label>
                        <input type="text" id="item_id" class="ml-10" v-model="disbursement_id" disabled>
                    </div>
                    <template #dropdown>
                    <el-dropdown-menu>
                            <div @click.prevent="disbursement_id = id" class="bg-white shadow rounded-md m-5 text-left w-64">
                                <el-dropdown-item class="flex flex-col text-left">
                                       <div class="border-b-2 w-full">name: {{ name }}</div>
                                       <div class="w-full">id:{{id}}| Employee id: {{ employee_id }} </div>
                                </el-dropdown-item>

                            </div>

                    </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>


            <el-form-item label="quantity">
                <el-input class="ml-15" v-model="quantity" />
            </el-form-item>


            <!-- end -->


            <button
            type="submit"
            class="text-white bg-blue-700 hover:bg-[#2C3E50] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
            submit
            </button>
            <!-- <el-button type="primary">ارسال</el-button> -->

        </form>

        <!-- form end -->


        </el-dialog>








    <el-dialog
    v-model="dialogDelete"
    title="Delete Item in Disbursement voucher"
    width="500"
    :before-close="handleClose"
  >
    <span class="text-lg text-[#2C3E50]">are you sure you want to delete this Item ?</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDelete = false">No</el-button>
        <el-button type="primary" @click="deleteDisbursementItem()">
          Yes
        </el-button>
      </div>
    </template>
  </el-dialog>




    </AdminLayout>
</template>

<script setup>
import AdminLayout from '../../layouts/AdminLayout.vue';
import { useRoute } from 'vue-router'
const route = useRoute()

import { storeToRefs } from 'pinia'
import { DisbursementvoucherStore } from '../../stores/disbursementvoucher';
// for edit Addition Voucher
const { DisbursementVoucherItems, id, name, notes, employee_id, status, organization_id, warehouse_id, warehouse, organization, employees } = storeToRefs(DisbursementvoucherStore())
const { showItemsDisbursementVoucher, UpdateDisbursementVoucher, getWarehouse, getEmployees, CalculateQuantityAdditionVoucher } = DisbursementvoucherStore()
showItemsDisbursementVoucher(route.params.id)
getWarehouse()
getEmployees()


import { DisbursementStore } from '../../stores/disbursementitems';
const { Items, quantity, disbursement_id, item_id, isAddMode, dialogVisible, editMode, dialogDelete } = storeToRefs(DisbursementStore())
const { showItems, AddDisbursementItem, openaddmodel, openEditModel, UpdateDisbursementItem, opendeletemodel, deleteDisbursementItem } = DisbursementStore()
showItems() // for select item for disbursement

</script>

<style lang="scss" scoped>

</style>
