<template>
    <div>
        <router-view></router-view>

    </div>
</template>

<script>


export default {

    data(){
        return{
            myPermissions: 'asdasdasd',
            myRole: []

        }

    },
    methods:{
         checkRolesAuthenticity(){
        axios.get('/api/user/permissions', {
            headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then((response) => {
                this.myPermissions = response.data.permissions
                this.myRole = response.data.role
                // this.root.myPermissions  = response.data.permissions
                // inject('myPermissions') = response.data.permissions
            })
            .catch((error) => {
            if(!error.response && error.message === 'Network Error'){
                ElNotification({
                title: 'خطأ',
                message: 'تأكد من الاتصال بالانترنت',
                type: 'error',
                showClose: false,
                })
            }else{
                // console.log(error)
                // ElNotification({
                // title: 'خطأ',
                // message: error,
                // type: 'error',
                // showClose: false,
                // })
            }
        })
        }
    },
    mounted(){
        this.checkRolesAuthenticity()

    }


}



</script>
