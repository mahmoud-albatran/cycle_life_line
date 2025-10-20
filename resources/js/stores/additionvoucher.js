import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import router from '../router'

export const AdditionvoucherStore = defineStore("AdditionvoucherData",{
    state : () => ({
      loadingVouchers: false,
      Vouchers: [],

      loadingSubmitVoucher: false,
      loadingGetWarehouse: false,
      warehouse: [],
      organization: [],
      employees: [],



      //   search
      search: null,

      //   fillter status and type
      filterOrganization: null,
      fillterWarehouse: null,
      value: [],






    //   data
      id: '',
      addition_number: '',
      quantity_Voucher: '',
      truck_number: '',
      status: '',
      employee_id: '',
      organization_id: '',
      warehouse_id: '',


    //   for edit page Addition Voucher

    loadingAdditionVoucherItems: false,
    AdditionVoucherItems: [],


    // for delete mode
    dialogDelete: false

    }),

    getters: {

    },

    actions: {

        async showVoucher(current_page){
           this.Vouchers = []
           this.loadingVouchers = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/Addition-vouchers', {
                params: {
                    page: currentPage,
                    search: this.search,

                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Vouchers = response.data.vouchers
                console.log(this.Vouchers)
            })
            .catch((error) => {
                console.log(error)
                ElNotification({
                    title: 'Error',
                    message: error.response.data.message,
                    type: 'error',
                    showClose: false,
                })

            }).finally(() => {
                this.loadingVouchers = false
            })
        },
        async AddVoucher(){
           this.loadingSubmitVoucher = true



           let form_data = new FormData();


            form_data.append('addition_number', this.addition_number);
            // form_data.append('Quantity', this.Quantity);
            form_data.append('truck_number', this.truck_number);
            form_data.append('status', this.status);
            form_data.append('employee_id', this.employee_id);
            form_data.append('organization_id', this.organization_id);
            form_data.append('warehouse_id', this.warehouse_id);

           axios.post('api/Addition-vouchers', form_data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
           })
           .then((response) => {
                console.log(response.data)
                  ElNotification({
                    title: 'success',
                    message: response.data.message,
                    type: 'success',
                    showClose: false,
                })
                this.resetFormData()
                router.push({
                    name: 'additionVoucherItems',
                    params: { id: response.data.id }
                })
            })
            .catch((error) => {
                console.log(error)
                if(!error.response && error.message === 'Network Error'){
                    ElNotification({
                    title: 'Error',
                    message: 'تأكد من الاتصال بالانترنت',
                    type: 'error',
                    showClose: false,
                    })
                }else{

                    ElNotification({
                        title: 'Error',
                        message: error.response.data.message,
                        type: 'error',
                        showClose: false,
                    })
                }
            }).finally(() => {
                this.loadingSubmitVoucher = false
            })
        },
        resetFormData(){
            this.id= null
            this.addition_number= null
            this.quantity_Voucher= null
            this.truck_number= null
            this.status= null
            this.employee_id= null
            this.organization_id= null
            this.warehouse_id= null
        },
        async UpdateAdditionVoucher(){
           this.loadingAddOrganization = true


           axios.put('api/Addition-vouchers/'+this.id, {
            addition_number: this.addition_number,
            // quantity_Voucher: this.quantity_Voucher,
            truck_number: this.truck_number,
            status: this.status,
            employee_id: this.employee_id,
            organization_id: this.organization_id,
            warehouse_id: this.warehouse_id,
           }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
           })
           .then((response) => {
                console.log(response.data)
                  ElNotification({
                    title: 'success',
                    message: response.data.message,
                    type: 'success',
                    showClose: false,
                })

                // this.resetFormData()
            })
            .catch((error) => {
                console.log(error)
                if(!error.response && error.message === 'Network Error'){
                    ElNotification({
                    title: 'Error',
                    message: 'تأكد من الاتصال بالانترنت',
                    type: 'error',
                    showClose: false,
                    })
                }else{

                    ElNotification({
                        title: 'Error',
                        message: error.response.data.message,
                        type: 'error',
                        showClose: false,
                    })
                }
            }).finally(() => {
                this.loadingAddOrganization = false
            })
        },
        opendeletemodel(AdditionVoucher){
            this.dialogDelete = true;

            this.id= AdditionVoucher.id
        },
        async deleteAdditionVoucher(){
           axios.delete('api/Addition-vouchers/'+this.id, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
           })
           .then((response) => {
                console.log(response.data)
                router.go(0)
                  ElNotification({
                    title: 'success',
                    message: response.data.message,
                    type: 'success',
                    showClose: false,
                })
                this.dialogDelete = false;
                // this.showOrganization()


            })
            .catch((error) => {
                console.log(error)
                if(!error.response && error.message === 'Network Error'){
                    ElNotification({
                    title: 'Error',
                    message: 'تأكد من الاتصال بالانترنت',
                    type: 'error',
                    showClose: false,
                    })
                }else{

                    ElNotification({
                        title: 'Error',
                        message: error.response.data.message,
                        type: 'error',
                        showClose: false,
                    })
                }
            }).finally(() => {

            })
        },
        async showItemsAdditionVoucher(Addition_Voucher){
           this.AdditionVoucherItems = []
           this.loadingAdditionVoucherItems = true
           axios.get('api/Addition-vouchers/'+Addition_Voucher, {
                // params: {
                //     page: Addition_Voucher,
                // },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.AdditionVoucherItems = response.data.items
                this.id= response.data.detailsVoucher.id
                this.addition_number= response.data.detailsVoucher.addition_number
                this.quantity_Voucher= response.data.detailsVoucher.quantity
                this.truck_number= response.data.detailsVoucher.truck_number
                // this.recipient_id= response.data.detailsVoucher.recipient_id
                // this.recipient_name= response.data.detailsVoucher.recipient_name
                // this.recipient_mobile= response.data.detailsVoucher.recipient_mobile
                // this.type= response.data.detailsVoucher.type
                this.status= response.data.detailsVoucher.status
                this.employee_id= response.data.detailsVoucher.employee_id
                this.organization_id= response.data.detailsVoucher.organization_id
                this.warehouse_id= response.data.detailsVoucher.warehouse_id
                console.log(this.AdditionVoucherItems)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingAdditionVoucherItems = false
            })
        },
        async getWarehouse(){

            this.warehouse = []
            this.organization = []
           this.loadingGetWarehouse = true
           axios.get('api/Addition-voucher/warehouses', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.warehouse = response.data.warehouse
                // this.fillterWarehouse = this.warehouse
                this.organization = response.data.organization
                this.filterOrganization = this.organization
                console.log(this.warehouse)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingGetWarehouse = false
            })
        },
        async getEmployees(){

            this.employees = []
           this.loadingGetWarehouse = true
           axios.get('api/Addition-voucher/employees', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.employees = response.data.employees
                console.log(this.employees)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingGetWarehouse = false
            })
        },
        async CalculateQuantityAdditionVoucher(){
            axios.post('api/Addition-voucher/Calculate', {
                id: this.id
            }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
           })
           .then((response) => {
                console.log(response.data)
                  ElNotification({
                    title: 'success',
                    message: response.data.message,
                    type: 'success',
                    showClose: false,
                })
                // this.resetFormData()
                this.quantity = response.data.quantity
                router.push({
                    name: 'additionVoucherItems',
                    params: { id: response.data.id }
                })
            })
            .catch((error) => {
                console.log(error)
                if(!error.response && error.message === 'Network Error'){
                    ElNotification({
                    title: 'Error',
                    message: 'تأكد من الاتصال بالانترنت',
                    type: 'error',
                    showClose: false,
                    })
                }else{

                    ElNotification({
                        title: 'Error',
                        message: error.response.data.message,
                        type: 'error',
                        showClose: false,
                    })
                }
            }).finally(() => {
                this.loadingSubmitVoucher = false
            })
        },
        async ReportVoucher(current_page){
           this.Vouchers = []
           this.loadingVouchers = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/vouchers-Addition/report', {
                params: {
                    page: currentPage,
                    search: this.search,
                    filterOrganization: this.filterOrganization,
                    fillterWarehouse: this.fillterWarehouse,
                    value: this.value
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Vouchers = response.data.vouchers
                console.log(this.Vouchers)
            })
            .catch((error) => {
                console.log(error)
                 ElNotification({
                    title: 'Error',
                    message: error.response.data.message,
                    type: 'error',
                    showClose: false,
                })
            }).finally(() => {
                this.loadingVouchers = false
            })
        },


    }

})
