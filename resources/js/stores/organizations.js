import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const OrganizationStore = defineStore("OrganizationData",{
    state : () => ({
      loadingOrganization: false,
      Organizations: [],

      loadingAddOrganization: false,
      loadingGetObserver: false,
      Observer: [],


      //   search
      search: null,



    //   data
      id: '',
      name: '',
      email: '',
      whats_number: '',
      user_id: '',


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

        async showOrganization(current_page){
           this.Organizations = []
           this.loadingOrganization = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/organizations', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Organizations = response.data.organizations
                console.log(this.Organizations)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingOrganization = false
            })
        },
        async AddOrganization(){
           this.loadingAddOrganization = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('email', this.email);
            form_data.append('whats_number', this.whats_number);
            form_data.append('user_id', this.user_id);

           axios.post('api/organizations', form_data, {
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
                this.showOrganization()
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
                this.loadingAddOrganization = false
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
            this.whats_number= null
            this.user_id= null
        },
        openEditModel(organization){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= organization.id
            this.name= organization.name
            this.email= organization.email
            this.whats_number= organization.whats_number
            this.user_id= organization.user_id
        },
         async UpdateOrganization(){
           this.loadingAddOrganization = true



           let form_data = new FormData();

            form_data.append('name', this.name);
            form_data.append('email', this.email);
            form_data.append('whats_number', this.whats_number);
            form_data.append('user_id', this.user_id);
            // form_data.append('_method', 'put');

           axios.put('api/organizations/'+this.id, {
            name: this.name,
            email: this.email,
            whats_number: this.whats_number,
            user_id: this.user_id,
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
                this.showOrganization()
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
                this.loadingAddOrganization = false
            })
        },
        opendeletemodel(organization){
            this.dialogDelete = true;

            this.id= organization.id
        },
        async deleteOrganization(){
           axios.delete('api/organizations/'+this.id, {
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
                this.showOrganization()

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
