<template>
    <AdminLayout>
     <div class="mt-5 mx-auto  px-4 lg:px-12">
      <!-- Start coding here -->

            <h2 class="text-4xl font-bold mb-10 text-[#2C3E50] border-b-4 w-fit pb-5">Items</h2>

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
                  id="simple-search" @keydown="showItems()" v-model="search"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Search"
                  required=""
                />
              </div>
            </form>
          </div>
          <div
            class="w-full md:w-auto flex md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end space-x-3 flex-shrink-0"
          >

            <el-dropdown split-button type="primary">
                <div class="min-w-24">{{ categoryType? categoryType.name : 'All' }}</div>
                <template #dropdown>
                <el-dropdown-menu class="min-w-24 text-center">
                        <option @click.prevent="categoryType = ''">All</option>

                        <option v-for="category in categories" :value="category.id" @click.prevent="categoryType = category">{{category.name}}</option>
                </el-dropdown-menu>
                </template>
            </el-dropdown>
            <el-dropdown v-if="$root.myRole.name != 'manager'" split-button type="primary">
                <!-- {{fillterWarehouse?.name}} -->
                <div class="min-w-24">{{fillterWarehouse? fillterWarehouse.name : 'select Warehouse'}}</div>

                <template #dropdown>
                <el-dropdown-menu class="min-w-24 text-center">
                    <option v-for="order in warehouses" :value="order.id" @click.prevent="fillterWarehouse = order">{{order.name}}</option>
                </el-dropdown-menu>
                </template>
            </el-dropdown>


          </div>

        </div>
        <div class="flex flex-col md:flex-row items-center justify-end space-y-3 md:space-y-0 md:space-x-4 p-4 border-b border-b-gray-200">

            <div class="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0" >
                <download-excel :data="Items.data" :fields="itemss.json_fields" name="Items.xls" class="flex items-center min-w-40 border border-[#2C3E50] hover:bg-[#2C3E50] focus:ring-4 px-2 py-1 focus:ring-blue-300 rounded-full text-sm text-[#2C3E50] hover:text-white cursor-pointer font-semibold">

                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                    Download Excel
                <!-- <img src="download_icon.png" /> -->
                </download-excel>
                <!-- <button
                    type="button"
                    @click="showItems()"
                    class="flex cursor-pointer items-center justify-center text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-sm text-sm px-4 py-1"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 mr-2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>

                    Reloading data
                </button> -->

                <button
                    type="button"
                    @click="showItems()"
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
                :data="Items.data"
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
                        <el-table-column label="disbursement Quantity" prop="quantity" />
                        <el-table-column label="date">
                            <template #default="props">
                            {{ dayjs(props.row.created_at) }}
                        </template>
                        </el-table-column>
                        <el-table-column label="truck number" prop="disbursement.name" />
                        <el-table-column label="disbursement notes" prop="disbursement.notes" />
                        <el-table-column label="مجمل المصروفات في السند" prop="disbursement.quantity" />
                        <el-table-column label="المستلم" prop="disbursement.employee.name" />

                    </el-table>
                    </div>
                </template>
                </el-table-column>
                <el-table-column label="category" prop="category.name" />
                <el-table-column label="type" prop="type" />
                <el-table-column label="components" prop="components" />
                <el-table-column label="weight" prop="weight" />
                <el-table-column label="exp_date" prop="exp_date" />
                <el-table-column label="notes" prop="name" />
                <el-table-column label="input_quantity" prop="input_quantity" />
                <el-table-column label="output_quantity" prop="output_quantity" />
                <el-table-column label="result" prop="result" />
                <el-table-column label="date">
                    <template #default="props">
                        {{ dayjs(props.row.created_at) }}
                    </template>
                </el-table-column>
            </el-table>



          <!-- <table
            class="w-full text-sm text-left text-gray-500 dark:text-gray-400"
          >
            <thead
              class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400"
            >
              <tr>
                <th scope="col" class="px-4 py-3">category</th>
                <th scope="col" class="px-4 py-3">type</th>
                <th scope="col" class="px-4 py-3">components</th>
                <th scope="col" class="px-4 py-3">weight</th>
                <th scope="col" class="px-4 py-3">unit</th>
                <th scope="col" class="px-4 py-3">exp_date</th>
                <th scope="col" class="px-4 py-3">notes</th>
                <th scope="col" class="px-4 py-3">input_quantity</th>
                <th scope="col" class="px-4 py-3">output_quantity</th>
                <th scope="col" class="px-4 py-3">result</th>
                <th scope="col" class="px-4 py-3">Setting</th>
              </tr>
            </thead>

            <tbody v-if="!loadingItems">
              <tr
                v-for="(order, index) in Items.data"
                :key="order.id"
                class="border-b dark:border-gray-700"
              >
                <th
                  scope="row"
                  class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                   {{ order.category.name }}
                </th>
                <td class="px-4 py-3">{{ order.type }}</td>
                <td class="px-4 py-3">{{ order.components }}</td>
                <td class="px-4 py-3">{{ order.weight }}</td>
                <td class="px-4 py-3">{{ order.unit }}</td>
                <td class="px-4 py-3">{{ order.exp_date }}</td>
                <td class="px-4 py-3">{{ order.name }}</td>
                <td class="px-4 py-3">{{ order.input_quantity }}</td>
                <td class="px-4 py-3">{{ order.output_quantity }}</td>
                <td class="px-4 py-3">{{ order.result }}</td>

                <td class="px-4 py-3 flex items-center justify-end">

                  <button
                    :id="`${order.id}-button`"
                    :data-dropdown-toggle="`${order.id}`"
                    class="inline-flex items-center p-0.5 text-sm font-medium text-center text-gray-500 hover:text-gray-800 rounded-lg focus:outline-none dark:text-gray-400 dark:hover:text-gray-100"
                    type="button"
                  >
                    <svg
                      class="w-5 h-5"
                      aria-hidden="true"
                      fill="currentColor"
                      viewbox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"
                      />
                    </svg>
                  </button>
                  <div
                    :id="`${order.id}`"
                    class="hidden z-10 w-44 bg-white rounded divide-y divide-gray-100 shadow dark:bg-gray-700 dark:divide-gray-600"
                  >


                    <ul
                      class="py-1 text-sm text-gray-700 dark:text-gray-200"
                      :aria-labelledby="`${order.id}-button`"
                    >
                      <li>

                      </li>
                    </ul>
                    <div class="py-1">

                    </div>
                  </div>
                </td>
              </tr>
            </tbody>

            <tbody v-else>
                <tr>
                    <td colspan="5">

                        <el-table v-loading="fullscreenLoading" style="width: 100%">

                        </el-table>

                    </td>
                </tr>
            </tbody>
          </table> -->




        </div>
        <nav
          class="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0 p-4"
          aria-label="Table navigation"
        >
        <div class="flex">
            <div v-for="link in Items.links" :key="link" class="" >
                <div v-if="link.url != null">

                    <a :class="{'bg-gray-200' : link.label == Items.current_page}" :href="link.url" @click.prevent="showItems(link.page)" class="rounded-md p-3 border border-gray-200 m-1" v-html="link.label">

                    </a>
                </div>
            </div>
        </div>
        </nav>
      </div>
    </div>










    <el-dialog
    v-model="dialogDelete"
    title="Delete Warehouse"
    width="500"
    :before-close="handleClose"
  >
    <span>are you sure you want to delete this Item ?</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDelete = false">No</el-button>
        <el-button type="primary" @click="deleteItem()">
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

// for Items
import { ItemStore } from '../../stores/Items';
import { ref } from 'vue';
const { Items, loadingItems, search, categories, warehouses, categoryType, fillterWarehouse, value } = storeToRefs(ItemStore())
const { showItems, getCategories, getWarehouses, ExportExcle } = ItemStore()
showItems()
getCategories()
getWarehouses()

const fullscreenLoading = ref(true)





import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime"; // Import the relativeTime plugin

dayjs.extend(relativeTime); // Extend Day.js with the relativeTime plugin




const itemss = {
        json_fields: {
                "Category": "category.name",
                type: "type",
                components: "components",
                weight: "weight",
                exp_date: "exp_date",
                notes: "name",
                input_quantity: "input_quantity",
                output_quantity: "output_quantity",
                result: "result",
                "create at": "created_at",
                // disbursement: {
                //     field: "disbursement_items.quantity",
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

<style lang="scss" scoped>

</style>










