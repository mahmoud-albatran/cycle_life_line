import { defineStore } from 'pinia'
import axios from 'axios'
import { ElNotification } from 'element-plus'

export const AuthPermissionStore = defineStore("AuthPermission",{
    state : () => ({
      loadingmyPermissions: false,
      myPermissions: [],

    }),

    getters: {

    },

    actions: {

        async showMyPermission(current_page){
           this.myPermissions = []
           this.loadingmyPermissions = true
           axios.get('api/user/permissions', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
           })
           .then((response) => {
                this.myPermissions = response.data.permissions
                console.log(this.myPermissions)
            })
            .catch((error) => {
                console.log(error)
            }).finally(() => {
                this.loadingmyPermissions = false
            })
        },


    }

})
