import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const ProfileStore = defineStore("ProfileData",{
    state : () => ({

      loadingSubmitProfile: false,

      //   search
      search: null,



    //   data
      id: null,
      name: JSON.parse(localStorage.getItem('auth')).name,
      email: JSON.parse(localStorage.getItem('auth')).email,
      phone_number: JSON.parse(localStorage.getItem('auth')).phone_number,
      profile_photo_path: JSON.parse(localStorage.getItem('auth')).profile_photo_path,



      old_password: '',
      new_password: '',
      confirm_password: '',


      devices: [],
      current_token: [],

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

        async UpdateProfile(){
           this.loadingSubmitProfile = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('email', this.email);
            form_data.append('phone_number', this.phone_number);


           axios.post('api/user/profile', form_data, {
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
                localStorage.setItem('auth', JSON.stringify(response.data.user))
                // this.isAddMode = false;
                // this.dialogVisible = false;
                // this.editMode = false;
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
                this.loadingSubmitProfile = false
            })
        },
        selectFile(){
             let fileElm = document.createElement('input');
            fileElm.setAttribute('type', 'file');
            fileElm.addEventListener('change', () => {
                if(fileElm.files.length == 0){
                    console.log('00');
                    return;
                }
                this.profile_photo_path = fileElm.files[0];
                this.sendMessage();
            });
            fileElm.click();
        },
        async sendMessage(){
            const formData = new FormData();
            formData.append("profile_photo_path", this.profile_photo_path);

            axios.post('api/user/photo', formData, {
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
                localStorage.setItem('auth', JSON.stringify(response.data.user))
                this.profile_photo_path = response.data.user.profile_photo_path

                // this.isAddMode = false;
                // this.dialogVisible = false;
                // this.editMode = false;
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
                // this.loadingSubmitProfile = false
            })


        },
        async UpdatePassword(){
            const formData = new FormData();
            formData.append("old_password", this.old_password);
            formData.append("new_password", this.new_password);
            formData.append("confirm_password", this.confirm_password);

            axios.post('api/user/pass', formData, {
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

                this.old_password = false;
                this.new_password = false;
                this.confirm_password = false;
                // this.dialogVisible = false;
                // this.editMode = false;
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
                // this.loadingSubmitProfile = false
            })


        },
        async gettokens(){
            axios.get('/api/user', {
                headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            .then((response) => {
                console.log(response.data)
                this.devices = response.data.tokens;
                this.current_token = response.data.current_token;
                // localStorage.setItem('phone', response.data.phone)
                })
                .catch((error) => {
                if(!error.response && error.message === 'Network Error'){
                    ElNotification({
                    title: 'Error',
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
            this.item_number= null

        },
        opendeletemodel(category){
            this.dialogDelete = true;

            this.id= category.id
        },
        async deleteCategory(){
           axios.delete('api/categories/'+this.id, {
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
                this.showCategories()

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

    }

})
