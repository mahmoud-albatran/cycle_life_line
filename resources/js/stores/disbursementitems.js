import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import router from '../router'

export const DisbursementStore = defineStore("DisbursementData",{
    state : () => ({
      loadingItems: false,
      Items: [],

      loadingAddItem: false,
    //   Observer: [],


      //   search
      search: null,



    //   data
      quantity: '',
      disbursement_id: '',
      item_id: '',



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

        async showItems(current_page){
           this.Items = []
           this.loadingItems = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/Disbursement-items', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Items = response.data.Items
                console.log(this.Items)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingItems = false
            })
        },
        async AddDisbursementItem(){
        //    this.loadingAddOrganization = true



           let form_data = new FormData();


            form_data.append('quantity', this.quantity);
            form_data.append('disbursement_id', this.disbursement_id);
            form_data.append('item_id', this.item_id);

           axios.post('api/Disbursement-items', form_data, {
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
                // this.showOrganization()
                this.resetFormData()

                router.go(0)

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
                // this.loadingAddOrganization = false
            })
        },
        openaddmodel(){
            this.isAddMode = true;
            this.dialogVisible = true;
            this.editMode = false;
            // this.resetFormData();
        },
        resetFormData(){

            this.quantity= null
            this.disbursement_id= null
            this.item_id= null

        },
        openEditModel(Item){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.quantity= Item.quantity
            this.disbursement_id= Item.disbursement_id
            this.item_id= Item.item_id


        },
         async UpdateDisbursementItem(){
           this.loadingAddOrganization = true


           axios.put('api/Disbursement-items/'+this.disbursement_id, {
               item_id: this.item_id,
               quantity: this.quantity,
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
                // this.showOrganization()

                this.resetFormData()
                router.go(0)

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
        opendeletemodel(disbursementItem){
            this.dialogDelete = true;

            this.disbursement_id= disbursementItem.disbursement_id
            this.item_id= disbursementItem.item_id
        },
        async deleteDisbursementItem(){
           axios.post('api/Disbursement-items/'+this.disbursement_id, {
               item_id: this.item_id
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
                this.dialogDelete = false;
                // this.showOrganization()
                router.go(0)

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
    //     async getObserver(){

    //         this.Observer = []
    //        this.loadingGetObserver = true
    //        axios.get('api/organization/observer', {
    //             headers: {
    //                 Authorization: `Bearer ${localStorage.getItem('token')}`
    //             }
    //        })
    //        .then((response) => {
    //             this.Observer = response.data.observer
    //             console.log(this.Observer)
    //         })
    //         .catch((error) => {
    //             console.log(error)
    //         }).finally(() => {
    //             this.loadingGetObserver = false
    //         })
    //     }



    }

})
