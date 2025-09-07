import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/utils/vant-ui'
import '@/styles/common.less'
import { Toast } from 'vant'
// import Vant from 'vant'
// import 'vant/lib/index.css'
// // 把vant所有的组件库都导入了
Vue.use(Toast)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
