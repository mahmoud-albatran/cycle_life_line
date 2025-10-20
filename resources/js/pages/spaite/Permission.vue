<script setup>
import axios from 'axios';
import AdminLayout from '../../layouts/AdminLayout.vue';
import { storeToRefs } from 'pinia'
import { PermissionStore } from '../../stores/permissions';
import { ref } from 'vue';
const { isAddMode, dialogVisible, editMode, dialogDelete, loadingPermission, Permissions, name, guard_name, search } = storeToRefs(PermissionStore())
const { showPermission, AddPermission, opendeletemodel, openaddmodel, openEditModel, UpdatePermission, deletePermission, getObserver } = PermissionStore()
import { ElLoading } from 'element-plus'

// const course_id = route.params.course_id

showPermission();
getObserver();


const fullscreenLoading = ref(true)




</script>

<template>
    <AdminLayout>
        <div class="mx-auto max-w-screen-xl px-4 lg:px-12">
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
                  id="simple-search" @keydown="showPermission()" v-model="search"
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
            <button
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
              Add New permission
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
                <th scope="col" class="px-4 py-3">guard_name</th>
                <th scope="col" class="px-4 py-3">Setting</th>
              </tr>
            </thead>

            <tbody v-if="!loadingPermission">
              <tr
                v-for="(order, index) in Permissions.data"
                :key="order.id"
                class="border-b dark:border-gray-700"
              >
                <th
                  scope="row"
                  class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {{ order.name }}
                </th>
                <td class="px-4 py-3">{{ order.guard_name }}</td>

                <td class="px-4 py-3 flex items-center justify-end">
                    <button
                        @click="openEditModel(order)"
                        class="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    >
                        تعديل
                    </button>
                       <button @click="opendeletemodel(order)"
                        href="#"
                        class="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                        >حذف</button>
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
                        <!-- <button
                          @click="openEditModel(order)"
                          class="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                          تعديل
                        </button> -->
                      </li>
                    </ul>
                    <div class="py-1">
                      <!-- <a @click="deleteOrder(order, index)"
                        href="#"
                        class="block py-2 px-4 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                        >حذف</a
                      > -->
                    </div>
                  </div>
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
            <div v-for="link in Permissions.links" :key="link" class="" >
                <div v-if="link.url != null">

                    <a :class="{'bg-gray-500' : link.label == Permissions.current_page}" :href="link.url" @click.prevent="showPermission(link.page)" class="rounded-md p-3" v-html="link.label"></a>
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
    <span>are you sure you want to delete this Permission ?</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogDelete = false">No</el-button>
        <el-button type="primary" @click="deletePermission()">
          Yes
        </el-button>
      </div>
    </template>
  </el-dialog>









  <el-dialog v-model="dialogVisible" :title="editMode ? 'Edit Permission' : 'Add Permission'" width="500">
        <!-- form start -->

        <form class="max-w-md mx-auto" @submit.prevent="editMode ? UpdatePermission() : AddPermission()">

            <el-form-item label="name">
                <el-input class="ml-15" v-model="name" />
            </el-form-item>


            <el-form-item label="guard">
                <el-select class="ml-9" v-model="guard_name" placeholder="select the observer for this guard">
                     <el-option
                        key="web"
                        label="web"
                        value="web"
                    />

                </el-select>
            </el-form-item>
            <!-- end -->


            <button
            type="submit"
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
            submit
            </button>
            <!-- <el-button type="primary">ارسال</el-button> -->

        </form>

        <!-- form end -->


        </el-dialog>




















    </AdminLayout>

</template>



<style lang="scss" scoped>

</style>
