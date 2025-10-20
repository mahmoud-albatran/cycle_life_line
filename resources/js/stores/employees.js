import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const EmployeeStore = defineStore("EmployeeData",{
    state : () => ({
      loadingEmployee: false,
      Employees: [],

      loadingSubmitEmployee: false,
      loadingGetWarehouse: false,
      Warehouses: [],



      //   search
      search: null,



    //   data
      id: '',
      identity: '',
      name: '',
      phone: '',
      email: '',
      password: '',
      warehouse_id: '',


    //   mode
    isAddMode: false,
    dialogVisible: false,
    editMode: false,


    // for delete mode
    dialogDelete: false

    }),

    getters: {

    },

    actions: {

        async showEmployee(current_page){
           this.Employees = []
           this.loadingEmployee = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/employees', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Employees = response.data.employees
                console.log(this.Employees)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingEmployee = false
            })
        },
        async AddEmployee(){
           this.loadingSubmitEmployee = true



           let form_data = new FormData();

            form_data.append('identity', this.identity);
            form_data.append('name', this.name);
            form_data.append('phone', this.phone);
            form_data.append('email', this.email);
            form_data.append('password', this.password);
            form_data.append('warehouse_id', this.warehouse_id);

           axios.post('api/employees', form_data, {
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
                this.isAddMode = false;
                this.dialogVisible = false;
                this.editMode = false;
                this.showEmployee()
                this.resetFormData()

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
                this.loadingSubmitEmployee = false
            })
        },
        openaddmodel(){
            this.isAddMode = true;
            this.dialogVisible = true;
            this.editMode = false;
            // this.resetFormData();
        },
        resetFormData(){
            this.id= null
            this.name= null
            this.identity= null
            this.phone= null
            this.email= null
            this.password= null
            this.warehouse_id= null
        },
        openEditModel(employee){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= employee.id
            this.name= employee.name
            this.identity= employee.identity
            this.phone= employee.phone
            this.email= employee.email
            this.password= employee.password
            this.warehouse_id= employee.warehouse_id
        },
         async UpdateEmployee(){
           this.loadingSubmitEmployee = true



        //    let form_data = new FormData();

            // form_data.append('name', this.name);
            // form_data.append('identity', this.identity);
            // form_data.append('phone', this.phone);
            // form_data.append('email', this.email);
            // form_data.append('password', this.password);
            // form_data.append('warehouse_id', this.warehouse_id);
            // form_data.append('_method', 'put');

           axios.put('api/employees/'+this.id, {
            name: this.name,
            identity: this.identity,
            phone: this.phone,
            email: this.email,
            password: this.password,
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
                this.isAddMode = false;
                this.dialogVisible = false;
                this.editMode = false;
                this.showEmployee()
                this.resetFormData()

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
                this.loadingSubmitEmployee = false
            })
        },
        opendeletemodel(employee){
            this.dialogDelete = true;

            this.id= employee.id
        },
        async deleteEmployee(){
           axios.delete('api/employees/'+this.id, {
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
                this.dialogDelete = false;
                this.showEmployee()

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
        async getWarehouses(){

            this.Warehouses = []
           this.loadingGetWarehouse = true
           axios.get('api/employees/warehouse', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Warehouses = response.data.warehouses
                console.log(this.Warehouses)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingGetWarehouse = false
            })
        }



    }

})
