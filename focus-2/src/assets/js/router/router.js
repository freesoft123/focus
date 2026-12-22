import { createRouter,createWebHistory } from 'vue-router';
import store from "store";
const router = new createRouter({
  history: createWebHistory(),//去掉地址栏#,history模式会请求服务器上的地址
  scrollBehavior: ((to, from, savedPosition) => {//解决VUE路由跳转到第二页位置不在顶部问题
    // savedPosition 会在你使用浏览器前进或后退按钮时候生效
    if (savedPosition) {
      return savedPosition
    } else {
      // 如果不是通过上述行为切换组件，就会让页面回到顶部
      return {x: 0, y: 0}
    }
  }),
  routes: [
    {
      path: '/',
      name: 'main',
      component: () => import('@/views/home/main'),
      redirect: '/screen',
      children:[
        {
          path: '/screen',
          name: 'screen',
          component: () => import('@/views/home/page/pageScreen')
        },
        {
          path: '/category',
          name: 'category',
          component: () => import('@/views/home/page/pageCategory')
        },
        {
          path: '/components',
          name: 'components',
          component: () => import('@/views/home/page/pageComponents')
        },
        {
          path: '/database',
          name: 'database',
          component: () => import('@/views/home/page/pageDataSource')
        },
        {
          path: '/map',
          name: 'map',
          component: () => import('@/views/home/page/pageMap')
        },
        {
          path: '/media',
          name: 'media',
          component: () => import('@/views/home/page/pageMedia')
        },
        {
          path: '/user',
          name: 'user',
          component: () => import('@/views/home/page/pageUser')
        }
      ]
    },
    {
      path: '/front',
      name: 'front',
      component: () => import('@/views/front/front'),
      redirect: '/login',
      children: [
        {
          path: '/login',
          name: 'login',
          component: () => import('@/views/front/login/login'),
        },
        {
          path: '/register',
          name: 'register',
          component: () => import('@/views/front/register/register'),
        }
      ]
    },
    {
      path: '/build/:category?/:id?-:title?',//为匹配参数id，加了符号-
      name: 'build',
      component: () => import('@/views/build/build'),
    },
    {
      path: '/view/:category?/:id?-:title?',//为匹配参数id，加了符号-
      name: 'view',
      component: () => import('@/views/view/view'),
    },

  ]
});
// eslint-disable-next-line
router.beforeEach((to, from) => {
  const isAuthenticated = store.get('isAuthenticated');
  if ( !isAuthenticated && to.name !== 'login' && to.name !== 'register' ) {
    // 将用户重定向到登录页面
    return { name: 'login' }
  } else if( isAuthenticated && to.name === 'login') {
    return { name: 'main' }
  }
});

export default router