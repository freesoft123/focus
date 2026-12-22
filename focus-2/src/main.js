import { createApp } from 'vue'
import App from './App.vue'
//引入全局样式表
import "@/assets/css/app.scss"
//引入iconfont图标
import "@/assets/icon/iconfont.css"
//引入animate动画
import "animate.css";
//引入路由
import router from "@/assets/js/router/router";
//引入element-plus
import ElementPlus from "element-plus";
//引入element-plus相关样式
import "element-plus/dist/index.css";
//本地化
import zhCn from "element-plus/es/locale/lang/zh-cn.mjs";
//引入echarts
import * as echarts from 'echarts';

import '@/assets/js/utils/es6'

const app = createApp(App);

app.use(router);

app.use(ElementPlus, {
    locale: zhCn,
});

app.config.globalProperties.$echarts = echarts;

app.mount('#app')
