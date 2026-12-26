import { createApp } from 'vue'
import App from './App.vue'

//ElementPlus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

//vue-router
import router from './router'

//Vuex store
import store from './store'

const app = createApp(App)
app.use(ElementPlus) //将 ElementPlus 插件注册到 Vue 应用中
app.use(router)
app.use(store)
app.mount('#app');