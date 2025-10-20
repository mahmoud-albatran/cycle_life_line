import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const DashboardStore = defineStore("DashboardData",{
    state : () => ({
      loadingStatistics: false,
      organizations: null,
      warehouses: null,
      additions: null,
      disbursements: null,
      categories: null,
      items: null,
      employees: null,


    }),

    getters: {

    },

    actions: {

        async showStatistics(current_page){
           this.Statistics = []
           this.loadingStatistics = true
           let currentPage = current_page != null ? current_page : 1;
           axios.get('api/statistics', {
                params: {
                    page: currentPage,
                    search: this.search
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.organizations = response.data.organizations
                this.warehouses = response.data.warehouses
                this.additions = response.data.additions
                this.disbursements = response.data.disbursements
                this.categories = response.data.categories
                this.items = response.data.items
                this.employees = response.data.employees
                console.log(this.warehouses)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingStatistics = false
            })
        },


    }

})
