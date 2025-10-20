import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import router from '../router'

export const ItemStore = defineStore("ItemData",{
    state : () => ({
      loadingItems: false,
      Items: [],

    loadingAddItem: false,
    categories: [],
    warehouses: [],

      //   search
      search: null,


    //   fillter warehouse and date
      categoryType: null,
      fillterWarehouse: null,
      value: [],



    //   data
      name: '',
      typeItem: '',
      components: '',
      weight: '',
      unit: '',
      exp_date: '',
      category_id: '',
      input_quantity: '',
      output_quantity: '',
      result: '',
      addition_voucher_id: '',
      warehouse_item_id: '',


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
           axios.get('api/items', {
                params: {
                    page: currentPage,
                    search: this.search,
                    categoryType: this.categoryType,
                    fillterWarehouse: this.fillterWarehouse,
                    value: this.value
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
                ElNotification({
                    title: 'info',
                    message: error.response.data.message,
                    type: 'info',
                    showClose: false,
                })
            }).finally(() => {
                this.loadingItems = false
            })
        },
        async AddItem(){
        //    this.loadingAddOrganization = true



           let form_data = new FormData();


            form_data.append('name', this.name);
            form_data.append('type', this.typeItem);
            form_data.append('components', this.components);
            form_data.append('weight', this.weight);
            form_data.append('unit', this.unit);
            form_data.append('exp_date', this.exp_date);
            form_data.append('category_id', this.category_id);
            form_data.append('input_quantity', this.input_quantity);
            // form_data.append('output_quantity', this.output_quantity);
            // form_data.append('result', this.result);
            form_data.append('addition_voucher_id', this.addition_voucher_id);
            form_data.append('warehouse_id', this.warehouse_item_id);

           axios.post('api/items', form_data, {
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

            this.name= null
            this.typeItem= null
            this.components= null
            this.weight= null
            this.unit= null
            this.exp_date= null
            this.category_id= null
            this.input_quantity= null
            this.output_quantity= null
            this.result= null
            this.addition_voucher_id= null
            this.warehouse_item_id= null

        },
        openEditModel(Item){

            this.editMode = true;
            this.dialogVisible = true;
            this.isAddMode = false;

            this.id= Item.id
            this.name= Item.name
            this.typeItem= Item.type
            this.components= Item.components.split(",");
            this.weight= Item.weight
            this.unit= Item.unit
            this.exp_date= Item.exp_date
            this.category_id= Item.category_id
            this.input_quantity= Item.input_quantity
            this.output_quantity= Item.output_quantity
            this.result= Item.result
            this.addition_voucher_id= Item.addition_voucher_id
            this.warehouse_item_id= Item.warehouse_item_id


        },
         async UpdateItem(){
           this.loadingAddOrganization = true


           axios.put('api/items/'+this.id, {
            id: this.id,
            name: this.name,
            type: this.typeItem,
            components: this.components.toString(),
            weight: this.weight,
            unit: this.unit,
            exp_date: this.exp_date,
            category_id: this.category_id,
            input_quantity: this.input_quantity,
            output_quantity: this.output_quantity,
            result: this.result,
            addition_voucher_id: this.addition_voucher_id,
            warehouse_id: this.warehouse_item_id,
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
        opendeletemodel(Item){
            this.dialogDelete = true;

            this.id= Item.id
        },
        async deleteItem(){
           axios.delete('api/items/'+this.id, {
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
        async getCategories(){

            this.categories = []
        //    this.loadingGetWarehouse = true
           axios.get('api/items/category', {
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
                // this.loadingGetWarehouse = false
            })
        },
        async getWarehouses(){

            this.warehouses = []
           axios.get('api/items/warehouse', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.warehouses = response.data.warehouses
                console.log(this.warehouses)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                // this.loadingGetWarehouse = false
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
