import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import router from '../router'

export const ReportStore = defineStore("ReportData",{
    state : () => ({
      loadingItems: false,
      Items: [],


      //   search
      search: null,

 //   fillter status and type
      filterCategory: null,
      fillterType: null,
      fillterOrganization: null,
      value: [],


    }),

    getters: {

    },

    actions: {

        async ReportItems(current_page){
           this.Items = []
           this.loadingItems = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/AdditionItem/report', {
                params: {
                    page: currentPage,
                    search: this.search,
                    filterCategory: this.filterCategory,
                    fillterType: this.fillterType,
                    fillterOrganization: this.fillterOrganization,
                    value: this.value
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.Items = response.data.items
                console.log(this.Items)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingItems = false
            })
        },


    }

})
