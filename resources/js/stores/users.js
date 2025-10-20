import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const UserStore = defineStore("UsernData",{
    state : () => ({
      loadingUser: false,
      Users: [],
      roles: null,

      loadingSubmitUser: false,
      loadingGetObserver: false,
      Observer: [],

      //   search
      search: null,



    //   data
      id: '',
      name: '',
      email: '',
      phone_number: '',
      password: '',
      role_id: '',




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

        async showUser(current_page){
           this.Users = []
           this.loadingUser = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/users', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Users = response.data.users
                this.roles = response.data.roles
                console.log(this.roles)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingUser = false
            })
        },
        async AddUser(){
           this.loadingSubmitUser = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('email', this.email);
            form_data.append('phone_number', this.phone_number);
            form_data.append('password', this.password);
            form_data.append('role_id', this.role_id);

           axios.post('api/users', form_data, {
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
                this.showUser()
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
                this.loadingSubmitUser = false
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
            this.email= null
            this.phone_number= null
            this.password= null
            this.role_id= null

        },
        openEditModel(user){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= user.id
            this.name= user.name
            this.email= user.email
            this.phone_number= user.phone_number
            this.password= user.password
            // this.role_id= user.role_id
        },
         async UpdateUser(){
           this.loadingSubmitUser = true

           axios.put('api/users/'+this.id, {
            name: this.name,
            email: this.email,
            phone_number: this.phone_number,
            password: this.password,
            role_id: this.role_id,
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
                this.showUser()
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
                this.loadingSubmitUser = false
            })
        },
        opendeletemodel(user){
            this.dialogDelete = true;

            this.id= user.id
        },
        async deleteUser(){
           axios.delete('api/users/'+this.id, {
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
                this.showUser()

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
