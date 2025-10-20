import './bootstrap';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia';
const pinia = createPinia()
import JsonExcel from "vue-json-excel3";
import 'boxicons';

createApp(App)
.use(router)
.use(pinia)
.use(ElementPlus)
.component("downloadExcel", JsonExcel)
.mount('#app');
