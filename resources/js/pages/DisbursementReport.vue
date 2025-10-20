<script setup>
import AdminLayout from '../layouts/AdminLayout.vue';
import { storeToRefs } from 'pinia'
import { DisbursementvoucherStore } from '../stores/disbursementvoucher';
const { Vouchers, loadingVouchers, search, fillterWarehouse, filterOrganization, value, warehouse, organization, ExcelDisbursementItem } = storeToRefs(DisbursementvoucherStore())
const { ReportVoucher, getWarehouse } = DisbursementvoucherStore()

getWarehouse()
// for Items




const DisbursementVouch = {
        json_fields: {
                "disbursement number": "disbursement_id",
                "category name": "item.category.name",
                "category item number": "item.category.item_number",
                quantity: "quantity",
                "item input quantity": "item.input_quantity",
                "item output quantity": "item.output_quantity",
                "item result quantity": "item.result",
                type: "item.type",
                components: "item.components",
                weight: "item.weight",
                unit: "item.unit",
                exp_date: "item.exp_date",
                "disbursement number": "disbursement.name",
                "disbursement notes": "disbursement.notes",
                "employee": "disbursement.employee.name",
                "create at": "created_at",
                // items: {
                //     field: "items",
                //     callback: (value) => {
                //         return JSON.stringify(value)
                //     },
                //     // quantity: disbursement_items.quantity
                // }
                // Telephone: "phone.mobile",
                // "Telephone 2": {
                // field: "phone.landline",
                //     callback: (value) => {
                //     return `Landline Phone - ${value}`;
                // },
                // },
        },
        // json_data: [
        //     {
        //         name: "Tony Peña",
        //         city: "New York",
        //         country: "United States",
        //         birthdate: "1978-03-15",
        //         phone: {
        //             mobile: "1-541-754-3010",
        //             landline: "(541) 754-3010",
        //         },
        //     },
        //     {
        //         name: "Thessaloniki",
        //         city: "Athens",
        //         country: "Greece",
        //         birthdate: "1987-11-23",
        //         phone: {
        //             mobile: "+1 855 275 5071",
        //             landline: "(2741) 2621-244",
        //         },
        //     },
        // ],
        json_meta: [
        [
            {
                key: "charset",
                value: "utf-8",
            },
        ],
    ],
}

</script>

<template>
    <AdminLayout>

        <div class="mt-5 mx-auto  px-4 lg:px-12">



            <h2 class="text-4xl font-bold mb-10 text-[#2C3E50] border-b-4 border-b-[#2C3E50] w-fit pb-5">Report Disbursement Voucher</h2>

        <div class="mx-auto  px-4 lg:px-12">
            <!-- Start coding here -->
            <div
                class="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden"
            >
                <div class="p-2">
                    <div class="w-full flex">
                        <el-date-picker class="w-[550px]"
                        v-model="value"
                        type="daterange"
                        range-separator="to"
                        start-placeholder="start date"
                        end-placeholder="end date"

                        />
                    </div>
                </div>
                <div
                class="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4 border-b border-b-gray-200"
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
                        id="simple-search" @keydown="ReportVoucher()" v-model="search"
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

                   <el-dropdown split-button type="primary">
                        <!-- {{filterOrganization}} -->
                         <div class="min-w-24">{{ filterOrganization? filterOrganization.name : 'select Organization' }}</div>
                        <template #dropdown>
                        <el-dropdown-menu class="min-w-24 text-center">
                             <option v-if="$root.myRole.name == 'manager' || $root.myRole.name == 'Observer'" :value="organization.id">{{organization.name}}</option>
                            <option v-else v-for="order in organization" :value="order.id" @click.prevent="filterOrganization = order">{{order.name}}</option>

                        </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                   <el-dropdown v-if="$root.myRole.name != 'manager'" split-button type="primary">
                        <!-- {{fillterWarehouse}} -->
                        <div class="min-w-24">{{ fillterWarehouse? fillterWarehouse.name : 'select warehouse' }}</div>
                        <template #dropdown>
                        <el-dropdown-menu class="min-w-24 text-center">
                            <option v-for="order in warehouse" :value="order.id" @click.prevent="fillterWarehouse = order">{{order.name}}</option>
                        </el-dropdown-menu>
                        </template>
                    </el-dropdown>

                </div>
                </div>

                 <div
              class="flex flex-col md:flex-row items-center justify-end space-y-3 md:space-y-0 md:space-x-4 p-4 border-b border-b-gray-200"
            >
              <div
                class="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0"
              >
                <download-excel :data="ExcelDisbursementItem"
                    :fields="DisbursementVouch.json_fields"
                     name="Items.xls"
                     class="flex items-center min-w-40 border border-[#2C3E50] hover:bg-[#2C3E50] focus:ring-4 px-2 py-1 focus:ring-blue-300 rounded-full text-sm text-[#2C3E50] hover:text-white cursor-pointer font-semibold">

                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                    Download Excel
                </download-excel>
                <!-- <button
                    type="button"
                    @click="ReportVoucher()"
                    class="flex cursor-pointer items-center justify-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-sm text-sm px-4 py-1"
                    >
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>

                    Reloading data
                    </button> -->

                <button
                    type="button"
                    @click="ReportVoucher()"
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


                <el-table
                    :data="Vouchers"
                    :border="parentBorder"
                    :preserve-expanded-content="preserveExpanded"
                    style="width: 100%"
                >
                    <el-table-column type="expand">
                    <template #default="props">
                        <div m="4" class="ml-2">
                        <!-- <p m="t-0 b-2">truck number: {{ props.row.truck_number }}</p>
                        <p m="t-0 b-2">recipient_id: {{ props.row.recipient_id }}</p>
                        <p m="t-0 b-2">recipient_name: {{ props.row.recipient_name }}</p>
                        <p m="t-0 b-2">recipient_mobile: {{ props.row.recipient_mobile }}</p> -->

                        <el-table :data="props.row.disbursement_items" :border="childBorder">
                            <el-table-column label="name" prop="item.category.name" />
                            <el-table-column label="item number" prop="item.category.item_number" />
                            <el-table-column label="type" prop="item.type" />
                            <el-table-column label="exp_date" prop="item.exp_date" />
                            <el-table-column label="components" prop="item.components" />
                            <el-table-column label="Disbursement Quantity" prop="quantity" />
                            <el-table-column label="rest of amount" prop="item.result" />
                            <!-- <el-table-column label="date" prop="created_at" /> -->
                        </el-table>
                        </div>
                    </template>
                    </el-table-column>
                    <el-table-column label="truck number" prop="name" />
                    <!-- <el-table-column label="addition number" prop="addition_number" /> -->
                    <el-table-column label="quantity" prop="quantity" />
                    <el-table-column label="notes" prop="notes" />
                    <el-table-column label="count Items" prop="disbursement_items_count" />
                    <el-table-column label="employee" prop="employee.name" />
                    <el-table-column label="date" prop="created_at" />

                </el-table>



                </div>
                <nav
                class="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0 p-4"
                aria-label="Table navigation"
                >
                <div class="flex">
                    <div v-for="link in Vouchers.links" :key="link" class="" >
                        <div v-if="link.url != null">

                            <a :class="{'bg-gray-500' : link.label == Vouchers.current_page}" :href="link.url" @click.prevent="ReportVoucher(link.page)" class="rounded-md p-3" v-html="link.label"></a>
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
    title="Delete Warehouse"
    width="500"
    :before-close="handleClose"
  >
    <span>are you sure you want to delete this Addition Voucher ?</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDelete = false">No</el-button>
        <el-button type="primary" @click="deleteAdditionVoucher()">
          Yes
        </el-button>
      </div>
    </template>
  </el-dialog>




    </AdminLayout>

</template>



<style lang="scss" scoped>

</style>
