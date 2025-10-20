import { createRouter, createWebHashHistory } from "vue-router";

import Login from "./pages/login.vue";
import Dashboard from "./pages/dashboard.vue";
import axios from "axios";
import Organization from "./pages/Organization.vue";
import Warehouse from "./pages/Warehouse.vue";
import AdditionVoucherItems from "./pages/manager/additionVoucherItems.vue";
import Voucher from "./pages/manager/Voucher.vue";
import DisbursementVoucher from "./pages/manager/DisbursementVoucher.vue";
import DisbursementVoucherItems from "./pages/manager/disbursementVoucherItems.vue";
import AdditionVoucher from "./pages/manager/AdditionVoucher.vue";
import Items from "./pages/manager/Items.vue";
import Category from "./pages/Category.vue";
import Employee from "./pages/Employee.vue";
import Permission from "./pages/spaite/Permission.vue";
import Role from "./pages/spaite/Role.vue";
import RolePermission from "./pages/spaite/Role-Permission.vue";
import User from "./pages/User.vue";
import AdditionReport from "./pages/AdditionReport.vue";
import DisbursementReport from "./pages/DisbursementReport.vue";
import Map from "./pages/map.vue";
import Setting from "./pages/setting.vue";
import MyProfile from "./pages/profile/myProfile.vue";
import DevicesLogin from "./pages/profile/DevicesLogin.vue";

const routes = [
    {
        path : '/',
        name : 'login',
        component : Login
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: Dashboard
    },
    {
        path: '/user',
        name: 'user',
        component: User
    },
    {
        path: '/organization',
        name: 'organization',
        component: Organization
    },
    {
        path: '/warehouse',
        name: 'warehouse',
        component: Warehouse
    },
    {
        path: '/employees',
        name: 'employees',
        component: Employee
    },
    {
        path: '/category',
        name: 'category',
        component: Category
    },
    {
        path: '/permission',
        name: 'permission',
        component: Permission
    },
    {
        path: '/role',
        name: 'role',
        component: Role
    },
    {
        path: '/role/:id',
        name: 'rolePermission',
        component: RolePermission
    },
    {
        path: '/addition-voucher',
        name: 'AdditionVoucher',
        component: AdditionVoucher
    },
    {
        path: '/addition-voucher/:id',
        name: 'additionVoucherItems',
        component: AdditionVoucherItems
    },
    {
        path: '/disbursement-voucher',
        name: 'DisbursementVoucher',
        component: DisbursementVoucher
    },
    {
        path: '/disbursement-voucher/:id',
        name: 'disbursementVoucherItems',
        component: DisbursementVoucherItems
    },
    {
        path: '/items',
        name: 'items',
        component: Items
    },
    {
        path: '/Addition-report',
        name: 'AdditionReport',
        component: AdditionReport
    },
    {
        path: '/Disbursement-report',
        name: 'DisbursementReport',
        component: DisbursementReport
    },
    {
        path: '/Map',
        name: 'map',
        component: Map
    },
    {
        path: '/setting',
        name: 'setting',
        component: Setting
    },
    {
        path: '/profile',
        name: 'profile',
        component: MyProfile
    },
    {
        path: '/login-data',
        name: 'devices',
        component: DevicesLogin
    },
];



const router = createRouter({
    history: createWebHashHistory(),
    routes
});


router.beforeEach((to, from) => {
  if (to.name === 'login') {
    return true
  }

  if (!localStorage.getItem('token')) {
    return {
      name: 'login'
    }
  }

//   checkRolesAuthenticity()
  checkTokenAuthenticity()
})

const checkTokenAuthenticity = () => {
  // http().get('/api/user', {
  axios.get('/api/user', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  })
    .then((response) => {
      console.log(response.data)
      localStorage.setItem('auth', JSON.stringify(response.data.auth))
      // localStorage.setItem('phone', response.data.phone)
    })
    .catch((error) => {
      if(!error.response && error.message === 'Network Error'){
        ElNotification({
          title: 'خطأ',
          message: 'تأكد من الاتصال بالانترنت',
          type: 'error',
          showClose: false,
        })
      }else{

        localStorage.removeItem('token')
        router.push({
          name: 'login'
        })
      }
      // console.log(error)
  })
}

// const props = defineProps({
//     myPermissions: Array,
//     myRole: Array
// })
// defineEmits({
//     myPermissions: Array,
//     myRole: Array
// })
// const checkRolesAuthenticity = () => {
//   axios.get('/api/user/permissions', {
//     headers: {
//       Authorization: `Bearer ${localStorage.getItem('token')}`
//     }
//   })
//     .then((response) => {
//         // this.myPermissions = response.data.permissions
//         props.myPermissions = response.data.permissions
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





export default router;



