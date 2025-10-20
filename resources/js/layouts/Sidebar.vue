<template>


 <aside class="w-64 bg-[#2C3A4B] text-white fixed top-0 left-0 z-40 py-6 pt-20 h-screen transition-transform -translate-x-full border-r border-gray-200 md:translate-x-0 flex flex-col justify-between"

     aria-label="Sidenav"
    id="drawer-navigation"
 >
      <div>
        <!-- Logo -->
        <!-- <div v-for="permission in $root.permissions">

                    {{ permission }}
        </div> -->
        <!-- {{permission}} -->

        <RouterLink to="dashboard" class="flex flex-col items-center mb-4">
            <img src="/public/assets/logo2.png" class="w-44" alt="">

        </RouterLink>
        <!-- {{ props  }} -->
        <!-- Menu -->
        <nav class="space-y-2 mx-1">
          <RouterLink v-if="$root.myPermissions.includes('dashboard')" to="/dashboard" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'dashboard' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
             <!-- <img v-if="useRoute().name === 'dashboard'" src="/public/assets/dashboard.png" alt=""> -->
             <!-- <i class='bx  bx-dashboard bx-sm mr-2' :class="{ 'text-[#2C3E50]' : useRoute().name == 'dashboard' }"></i> -->
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m20,11h-6c-.55,0-1,.45-1,1v8c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-8c0-.55-.45-1-1-1Zm-1,8h-4v-6h4v6Z"></path><path d="m10,15h-6c-.55,0-1,.45-1,1v4c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-4c0-.55-.45-1-1-1Zm-1,4h-4v-2h4v2Z"></path><path d="m20,3h-6c-.55,0-1,.45-1,1v4c0,.55.45,1,1,1h6c.55,0,1-.45,1-1v-4c0-.55-.45-1-1-1Zm-1,4h-4v-2h4v2Z"></path><path d="m10,3h-6c-.55,0-1,.45-1,1v8c0,.55.45,1,1,1h6c.55,0,1-.45,1-1V4c0-.55-.45-1-1-1Zm-1,8h-4v-6h4v6Z"></path>
            </svg>
             Dashboard
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Addition-Voucher')" to="/addition-voucher" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'AdditionVoucher' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">

             <!-- <i class='bx bx-building-house bx-sm mr-2' ></i> -->
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M21 11h-3V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v13c0 1.65 1.35 3 3 3h14c1.65 0 3-1.35 3-3v-6c0-.55-.45-1-1-1M5 19c-.55 0-1-.45-1-1V5h12v13a3 3 0 0 0 .17 1zm15-1c0 .55-.45 1-1 1s-1-.45-1-1v-5h2z"></path><path d="M6 7h8v2H6zM6 11h8v2H6zM11 15h3v2h-3z"></path>
            </svg>

            Addition Voucher

          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Disbursement-Voucher')" to="/disbursement-voucher" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'DisbursementVoucher' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M7 11c2.21 0 4-1.79 4-4S9.21 3 7 3 3 4.79 3 7s1.79 4 4 4m0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2M17 3c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2M7 21c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2M18 13h-2v3h-3v2h3v3h2v-3h3v-2h-3z"></path>
            </svg>
             Disbursement Voucher
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Items')" to="/items" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'items' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m15.71 5.29-3-3a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41ZM12 7.58l-1.59-1.59L12 4.4l1.59 1.59zM11.29 14.29l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0ZM13.58 18l-1.59 1.59L10.4 18l1.59-1.59zM18.71 8.29a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29s.51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3ZM18 13.58l-1.59-1.59L18 10.4l1.59 1.59zM6 16c.26 0 .51-.1.71-.29l3-3a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0l-3 3a.996.996 0 0 0 0 1.41l3 3c.2.2.45.29.71.29Zm0-5.59L7.59 12 6 13.59 4.41 12z"></path>
            </svg>
             Items
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Show-Users')" to="/user" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'user' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m10,13h-2c-2.76,0-5,2.24-5,5v1c0,.55.45,1,1,1h10c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Zm-5,5c0-1.65,1.35-3,3-3h2c1.65,0,3,1.35,3,3H5Z"></path><path d="m12.73,6.51c-.08-.22-.19-.42-.3-.62,0,0,0,0,0-.01-.69-1.14-1.93-1.89-3.42-1.89-2.28,0-4,1.72-4,4s1.72,4,4,4c1.49,0,2.73-.74,3.42-1.89,0,0,0,0,0-.01.12-.2.22-.4.3-.62.02-.06.03-.12.05-.18.06-.17.11-.34.15-.52.05-.25.07-.51.07-.78s-.03-.53-.07-.78c-.03-.18-.09-.35-.15-.52-.02-.06-.03-.12-.05-.18Zm-3.73,3.49c-1.18,0-2-.82-2-2s.82-2,2-2,2,.82,2,2-.82,2-2,2Z"></path><path d="m15,10c-.11,0-.22-.01-.33-.03-.22.66-.56,1.27-.98,1.81.41.13.84.22,1.31.22,2.28,0,4-1.72,4-4s-1.72-4-4-4c-.47,0-.9.09-1.31.22.43.53.76,1.14.98,1.81.11-.01.21-.03.33-.03,1.18,0,2,.82,2,2s-.82,2-2,2Z"></path><path d="m16,13h-1.11c.6.58,1.08,1.27,1.44,2.03,1.5.17,2.67,1.43,2.67,2.97h-2v1c0,.35-.07.69-.18,1h3.18c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Z"></path>
            </svg>
             users
          </RouterLink>

           <RouterLink v-if="$root.myPermissions.includes('Organization')" to="/organization" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'organization' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M11 6h2v2h-2zM15 6h2v2h-2zM15 10.03h2V12h-2zM15 14h2v2h-2zM7 15h2v2H7z"></path><path d="M3 16v5c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v5.59L2.29 14.3c-.29.29-.37.72-.22 1.09s.52.62.92.62Zm8 4H5v-5.59l3-3 3 3zm8-16v16h-6v-4a1.002 1.002 0 0 0 .7-1.71L8.99 9.58V3.99h10Z"></path>
            </svg>
              Organizations
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('show-Employee')" to="/employees" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'employees' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m10,13h-2c-2.76,0-5,2.24-5,5v1c0,.55.45,1,1,1h10c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Zm-5,5c0-1.65,1.35-3,3-3h2c1.65,0,3,1.35,3,3H5Z"></path><path d="m12.73,6.51c-.08-.22-.19-.42-.3-.62,0,0,0,0,0-.01-.69-1.14-1.93-1.89-3.42-1.89-2.28,0-4,1.72-4,4s1.72,4,4,4c1.49,0,2.73-.74,3.42-1.89,0,0,0,0,0-.01.12-.2.22-.4.3-.62.02-.06.03-.12.05-.18.06-.17.11-.34.15-.52.05-.25.07-.51.07-.78s-.03-.53-.07-.78c-.03-.18-.09-.35-.15-.52-.02-.06-.03-.12-.05-.18Zm-3.73,3.49c-1.18,0-2-.82-2-2s.82-2,2-2,2,.82,2,2-.82,2-2,2Z"></path><path d="m15,10c-.11,0-.22-.01-.33-.03-.22.66-.56,1.27-.98,1.81.41.13.84.22,1.31.22,2.28,0,4-1.72,4-4s-1.72-4-4-4c-.47,0-.9.09-1.31.22.43.53.76,1.14.98,1.81.11-.01.21-.03.33-.03,1.18,0,2,.82,2,2s-.82,2-2,2Z"></path><path d="m16,13h-1.11c.6.58,1.08,1.27,1.44,2.03,1.5.17,2.67,1.43,2.67,2.97h-2v1c0,.35-.07.69-.18,1h3.18c.55,0,1-.45,1-1v-1c0-2.76-2.24-5-5-5Z"></path>
            </svg>
              Employee
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Show-warehouse')" to="/warehouse" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'warehouse' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
                fill="currentColor" viewBox="0 0 24 24" >
                <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path d="m12,3C6.49,3,2,7.49,2,13v6c0,1.1.9,2,2,2h16c1.1,0,2-.9,2-2v-6c0-5.51-4.49-10-10-10Zm4,12h-8v-2h8v2Zm-8,4v-2h8v2h-8Zm12,0h-2v-6c0-1.1-.9-2-2-2h-8c-1.1,0-2,.9-2,2v6h-2v-6c0-4.41,3.59-8,8-8s8,3.59,8,8v6Z"></path>
            </svg>
              Warehouse
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Show-Category')" to="/category" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'category' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
                fill="currentColor" viewBox="0 0 24 24" >
                <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M5 19V5h14v14z"></path><path d="M7 7h10v2H7zM7 11h10v2H7zM7 15h10v2H7z"></path>
            </svg>
              Categories
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Reports-Addition')" to="/Addition-report" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'AdditionReport' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
             <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M5 21h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2M5 5h14v14H5z"></path><path d="m13.2 11.6-3-2-3.05 4.87 1.7 1.06 1.95-3.13 3 2 3.05-4.87-1.7-1.06z"></path>
            </svg>
            Addition-Voucher Reports
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Reports-Disbursement')" to="/Disbursement-report" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'DisbursementReport' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
                fill="currentColor" viewBox="0 0 24 24" >
                <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path d="M5 21h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2M5 5h14v14H5z"></path><path d="m13.2 11.6-3-2-3.05 4.87 1.7 1.06 1.95-3.13 3 2 3.05-4.87-1.7-1.06z"></path>
            </svg>
            disbursement-Voucher Reports
          </RouterLink>
          <RouterLink v-if="$root.myPermissions.includes('Map')" to="/Map" :class="{ 'bg-[#EAF5FF] text-[#2C3E50] font-semibold' : useRoute().name == 'map' }" class="flex items-center w-full px-6 py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="m21.51 6.14-5-3a.99.99 0 0 0-.87-.08L8.09 5.89 3.51 3.14a.99.99 0 0 0-1.01-.01c-.31.18-.51.51-.51.87v13c0 .35.18.68.49.86l5 3c.26.16.58.19.87.08l7.55-2.83 4.59 2.75c.16.1.34.14.51.14s.34-.04.49-.13c.31-.18.51-.51.51-.87V7a.99.99 0 0 0-.49-.86M7 18.23l-3-1.8V5.77l3 1.8v10.67Zm8-1.93-6 2.25V7.69l6-2.25zm5 1.93-3-1.8V5.77l3 1.8v10.67Z"></path>
            </svg>
            Map
          </RouterLink>

        </nav>
      </div>
      <!-- Settings & Logout -->
      <div class="space-y-2 px-6">
        <RouterLink to="/setting" class="flex items-center w-full py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">
            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m0 6c-1.08 0-2-.92-2-2s.92-2 2-2 2 .92 2 2-.92 2-2 2"></path><path d="m20.42 13.4-.51-.29c.05-.37.08-.74.08-1.11s-.03-.74-.08-1.11l.51-.29c.96-.55 1.28-1.78.73-2.73l-1-1.73a2.006 2.006 0 0 0-2.73-.73l-.53.31c-.58-.46-1.22-.83-1.9-1.11v-.6c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v.6c-.67.28-1.31.66-1.9 1.11l-.53-.31c-.96-.55-2.18-.22-2.73.73l-1 1.73c-.55.96-.22 2.18.73 2.73l.51.29c-.05.37-.08.74-.08 1.11s.03.74.08 1.11l-.51.29c-.96.55-1.28 1.78-.73 2.73l1 1.73c.55.95 1.77 1.28 2.73.73l.53-.31c.58.46 1.22.83 1.9 1.11v.6c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-.6a8.7 8.7 0 0 0 1.9-1.11l.53.31c.95.55 2.18.22 2.73-.73l1-1.73c.55-.96.22-2.18-.73-2.73m-2.59-2.78c.11.45.17.92.17 1.38s-.06.92-.17 1.38a1 1 0 0 0 .47 1.11l1.12.65-1 1.73-1.14-.66c-.38-.22-.87-.16-1.19.14-.68.65-1.51 1.13-2.38 1.4-.42.13-.71.52-.71.96v1.3h-2v-1.3c0-.44-.29-.83-.71-.96-.88-.27-1.7-.75-2.38-1.4a1.01 1.01 0 0 0-1.19-.15l-1.14.66-1-1.73 1.12-.65c.39-.22.58-.68.47-1.11-.11-.45-.17-.92-.17-1.38s.06-.93.17-1.38A1 1 0 0 0 5.7 9.5l-1.12-.65 1-1.73 1.14.66c.38.22.87.16 1.19-.14.68-.65 1.51-1.13 2.38-1.4.42-.13.71-.52.71-.96v-1.3h2v1.3c0 .44.29.83.71.96.88.27 1.7.75 2.38 1.4.32.31.81.36 1.19.14l1.14-.66 1 1.73-1.12.65c-.39.22-.58.68-.47 1.11Z"></path>
            </svg>

           Settings
        </RouterLink>
        <button @click.prevent="logout()" class="flex items-center w-full py-2 hover:bg-[#EAF5FF] hover:text-[#2C3E50] rounded-lg">

            <svg  xmlns="http://www.w3.org/2000/svg" width="24" height="24" class="mr-2"
            fill="currentColor" viewBox="0 0 24 24" >
            <!--Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free-->
            <path d="M9 13h7v-2H9V7l-6 5 6 5z"></path><path d="M19 3h-7v2h7v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path>
            </svg>
           Log out
        </button>
      </div>
    </aside>




</template>

<script setup>
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()



const logout = () => {
    axios.delete('api/logout/', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
        })
        .then((response) => {
            console.log(response.data)
                ElNotification({
                title: 'نجاح',
                message: response.data.message,
                type: 'success',
                showClose: false,
            })
            router.push({
                name: 'login'
            })


        })
        .catch((error) => {
            console.log(error)
            if(!error.response && error.message === 'Network Error'){
                ElNotification({
                title: 'خطأ',
                message: 'تأكد من الاتصال بالانترنت',
                type: 'error',
                showClose: false,
                })
            }else{

                ElNotification({
                    title: 'خطأ',
                    message: error.response.data.message,
                    type: 'error',
                    showClose: false,
                })
            }
        }).finally(() => {

        })
}

// import { inject } from 'vue'

// const emit = defineEmits([myPermissions, myRole])

// const checkRolesAuthenticity = () => {
//   axios.get('/api/user/permissions', {
//     headers: {
//       Authorization: `Bearer ${localStorage.getItem('token')}`
//     }
//   })
//     .then((response) => {
//         emit.myPermissions = response.data.permissions
//         // this.root.myPermissions  = response.data.permissions
//         // inject('myPermissions') = response.data.permissions
//     })
//     .catch((error) => {
//       if(!error.response && error.message === 'Network Error'){
//         ElNotification({
//           title: 'خطأ',
//           message: 'تأكد من الاتصال بالانترنت',
//           type: 'error',
//           showClose: false,
//         })
//       }else{
//           console.log(error)
//         ElNotification({
//           title: 'خطأ',
//           message: error,
//           type: 'error',
//           showClose: false,
//         })
//       }
//   })
// }

// checkRolesAuthenticity()
</script>

<style lang="scss" scoped>

</style>
