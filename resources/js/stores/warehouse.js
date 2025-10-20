import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const WarehouseStore = defineStore("WarehouseData",{
    state : () => ({
      loadingWarehouse: false,
      Warehouses: [],

      loadingSubmitWarehouse: false,
      loadingGetgetManager: false,
      Manager: [],
      Organization: [],

      loadingdiscussions: false,
      discussions: [],
      loadingCourseDetails: false,
      CourseDetails: [],

      //   search
      search: null,



    //   data
      id: '',
      name: '',
      point: [],
      location: '',
      size: '',
      status: '',
      user_id: '',
      organization_id: '',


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

        async showWarehouse(current_page){
           this.Warehouses = []
           this.loadingWarehouse = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/warehouses', {
                params: {
                    page: currentPage,
                    search: this.search
                },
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
                this.loadingWarehouse = false
            })
        },
        async AddWarehouse(){
           this.loadingSubmitWarehouse = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('point', this.point);
            form_data.append('location', this.location);
            form_data.append('size', this.size);
            form_data.append('status', this.status);
            form_data.append('user_id', this.user_id);
            form_data.append('organization_id', this.organization_id);

           axios.post('api/warehouses', form_data, {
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
                this.showWarehouse()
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
                this.loadingSubmitWarehouse = false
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
            this.point= []
            this.location= null
            this.size= null
            this.status= null
            this.user_id= null
            this.organization_id= null
        },
        openEditModel(warehouse){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;


            this.id= warehouse.id
            this.name= warehouse.name
            this.point= warehouse.point.split(",");
            this.location= warehouse.location
            this.size= warehouse.size
            this.status= warehouse.status
            this.user_id= warehouse.user_id
            this.organization_id= warehouse.organization_id
        },
         async UpdateWarehouse(){
           this.loadingSubmitWarehouse = true
           axios.put('api/warehouses/'+this.id, {
            id: this.id,
            name: this.name,
            point: this.point.toString(),
            location: this.location,
            size: this.size,
            status: this.status,
            user_id: this.user_id,
            organization_id: this.organization_id,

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
                this.showWarehouse()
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
                this.loadingSubmitWarehouse = false
            })
        },
        opendeletemodel(warehouse){
            this.dialogDelete = true;

            this.id= warehouse.id
        },
        async deleteWarehouse(){
           axios.delete('api/warehouses/'+this.id, {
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
                this.showWarehouse()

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
                this.id = null
            })
        },
        async getManager(){

            this.Manager = []
           this.loadingGetgetManager = true
           axios.get('api/warehouses/manager', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Manager = response.data.managers
                console.log(this.Manager)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingGetgetManager = false
            })
        },
        async getOrganization(){

            this.Organization = []
           axios.get('api/warehouses/organization', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Organization = response.data.organizations
                console.log(this.Organization)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
            })
        }



    }

})
