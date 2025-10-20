import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const RoleStore = defineStore("RoleData",{
    state : () => ({
      loadingRole: false,
      roles: [],

      loadingSubmitRole: false,
      loadingGetObserver: false,
      Observer: [],

      //   search
      search: null,



    //   data
      id: '',
      name: '',
      guard_name: '',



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

        async showRole(current_page){
           this.roles = []
           this.loadingRole = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/roles', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.roles = response.data.roles
                console.log(this.roles)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingRole = false
            })
        },
        async AddRole(){
           this.loadingSubmitRole = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('guard_name', this.guard_name);

           axios.post('api/roles', form_data, {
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
                this.showRole()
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
                this.loadingSubmitRole = false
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
            this.guard_name= null

        },
        openEditModel(role){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= role.id
            this.name= role.name
            this.guard_name= role.guard_name
        },
         async UpdateRole(){
           this.loadingSubmitRole = true

           axios.put('api/roles/'+this.id, {
            name: this.name,
            guard_name: this.guard_name,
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
                this.showRole()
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
                this.loadingSubmitRole = false
            })
        },
        opendeletemodel(role){
            this.dialogDelete = true;

            this.id= role.id
        },
        async deleteRole(){
           axios.delete('api/roles/'+this.id, {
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
                this.showRole()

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
        async getObserver(){

            this.Observer = []
           this.loadingGetObserver = true
           axios.get('api/organization/observer', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Observer = response.data.observer
                console.log(this.Observer)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingGetObserver = false
            })
        }



    }

})
