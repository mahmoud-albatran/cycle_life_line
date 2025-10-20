import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const CategoryStore = defineStore("CategoryData",{
    state : () => ({
      loadingCategory: false,
      categories: [],

      loadingSubmitCategory: false,
      Observer: [],

      //   search
      search: null,



    //   data
      id: '',
      name: '',
      item_number: '',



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

        async showCategories(current_page){
           this.categories = []
           this.loadingCategory = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/categories', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.categories = response.data.categories
                console.log(this.categories)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingCategory = false
            })
        },
        async AddCategory(){
           this.loadingSubmitCategory = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('item_number', this.item_number);


           axios.post('api/categories', form_data, {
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
                this.showCategories()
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
                this.loadingSubmitCategory = false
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
        openEditModel(organization){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= organization.id
            this.name= organization.name
            this.item_number= organization.item_number

        },
         async UpdateCategory(){
           this.loadingSubmitCategory = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('email', this.email);
            form_data.append('whats_number', this.whats_number);
            form_data.append('user_id', this.user_id);
            // form_data.append('_method', 'put');

           axios.put('api/categories/'+this.id, {
            name: this.name,
            item_number: this.item_number,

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
                this.showCategories()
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
                this.loadingSubmitCategory = false
            })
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
