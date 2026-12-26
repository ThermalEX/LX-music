import { createRouter, createWebHashHistory } from 'vue-router';
import Login from '@/routers/login.vue'
import Page404 from '@/routers/page404.vue';
import Index from '@/routers/index.vue';

import Content from '@/routers/index/content.vue'

import Clock from '@/routers/index/content/clock.vue'
import Todo from '@/routers/index/content/todo.vue'
import Search from '@/routers/index/content/search.vue'

import HomeTest from '@/routers/index/content/home/home-test.vue'
import HomePlay from '@/routers/index/content/home/home-play.vue'
import ClearTime from '@/routers/clearTime.vue';
import About from '@/routers/index/content/about.vue';


// 配置路由
const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/page404',
    name: 'Page404',
    component: Page404,
  },
  {
    path: '/index',
    name: 'Index',
    component: Index,
    redirect: '/index/content/home/hometest',
    children: [
      {
        path: 'content',
        name: 'Content',
        component: Content,
        children: [
          {
            path: 'clock',
            name: 'Clock',
            component: Clock,
          },
          {
            path: 'todo',
            name: 'Todo',
            component: Todo,
          },
          {
            path: 'search',
            name: 'Search',
            component: Search,
          },
          {
            path: 'home',
            name: 'Home',
            redirect: '/index/content/home/hometest',
            children: [
              {
                path: 'hometest',
                name: 'HomeTest',
                component: HomeTest,
              },
              {
                path: 'homeplay',
                name: 'HomePlay',
                component: HomePlay,
              },
            ]
          },
          {
            path: 'about',
            name: 'About',
            component: About,
          },
        ]
      },
    ]
  },
  {
    path: '/cleartime',
    name: 'ClaerTime',
    component: ClearTime,
  },
];


// 创建路由实例
const router = createRouter({
  history: createWebHashHistory(), // 使用 Hash 模式
  routes,  // 路由规则
});

// 添加全局导航守卫
router.beforeEach((to, from, next) => {
  // 判断用户是否已登录
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

  // 如果目标路由需要登录且用户未登录
  if (to.path !== '/login' && !isLoggedIn) {
    // 如果当前路由不是 `/page404`，避免无限循环
    if (to.path !== '/page404') {
      next({ name: 'Page404' });
    } else {
      next(); // 如果已经在 /page404 页面，直接继续
    }
  } else {
    next(); // 正常导航
  }
});


export default router;
