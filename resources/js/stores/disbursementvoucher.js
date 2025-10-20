import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import router from '../router'

export const DisbursementvoucherStore = defineStore("DisbursementvoucherData",{
    state : () => ({
      loadingVouchers: false,
      Vouchers: [],

      loadingSubmitVoucher: false,
      loadingGetWarehouse: false,
      warehouse: [],
      organization: [],
      employees: [],

      ExcelDisbursementItem: [],


      //   search
      search: null,



 //   fillter status and type
      filterOrganization: null,
      fillterWarehouse: null,
      value: [],




    //   data
      id: '',
      name: '',
      quantity: '',
      status: '',
      notes: '',
      employee_id: '',
      organization_id: '',
      warehouse_id: '',


    //   for edit page Addition Voucher

    loadingDisbursementVoucherItems: false,
    DisbursementVoucherItems: [],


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
           axios.get('api/Disbursement-voucher', {
                params: {
                    page: currentPage,
                    search: this.search,
                    filterOrganization: this.filterOrganization,
                    fillterWarehouse: this.fillterWarehouse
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


            form_data.append('name', this.name);
            // form_data.append('Quantity', this.Quantity);
            form_data.append('notes', this.notes);
            form_data.append('status', this.status);
            form_data.append('employee_id', this.employee_id);
            form_data.append('organization_id', this.organization_id);
            form_data.append('warehouse_id', this.warehouse_id);

           axios.post('api/Disbursement-voucher', form_data, {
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
                    name: 'disbursementVoucherItems',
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
            this.name= null
            this.quantity= null
            this.notes= null
            this.status= null
            this.employee_id= null
            this.organization_id= null
            this.warehouse_id= null
        },
        async UpdateDisbursementVoucher(){
           this.loadingAddOrganization = true


           axios.put('api/Disbursement-voucher/'+this.id, {
            name: this.name,
            quantity: this.quantity,
            notes: this.notes,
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
        opendeletemodel(DisbursementVoucher){
            this.dialogDelete = true;

            this.id= DisbursementVoucher.id
        },
        async deleteDisbursementVoucher(){
           axios.delete('api/Disbursement-voucher/'+this.id, {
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
        async showItemsDisbursementVoucher(Disbursement_Voucher){
           this.DisbursementVoucherItems = []
           this.loadingDisbursementVoucherItems = true
           axios.get('api/Disbursement-voucher/'+Disbursement_Voucher, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.DisbursementVoucherItems = response.data.items
                this.id= response.data.detailsVoucher.id
                this.name= response.data.detailsVoucher.name
                this.quantity= response.data.detailsVoucher.quantity
                this.notes= response.data.detailsVoucher.notes
                this.status= response.data.detailsVoucher.status
                this.employee_id= response.data.detailsVoucher.employee_id
                this.organization_id= response.data.detailsVoucher.organization_id
                this.warehouse_id= response.data.detailsVoucher.warehouse_id
                console.log(this.DisbursementVoucherItems)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingDisbursementVoucherItems = false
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
                    name: 'DisbursementVoucher',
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
           axios.get('api/vouchers-Disbursement/report', {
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
                this.ExcelDisbursementItem = response.data.DisbursementItem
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
