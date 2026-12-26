<template>
    <button class="logout-btn" @click="logout">
        <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#202020">
            <path
                d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#f6f6f6">
            <path
                d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z" />
        </svg>

    </button>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { inject } from 'vue';
const isDarkMode = inject('isDarkMode');

// 获取路由实例
const router = useRouter();

// 退出登录函数
function logout() {
    // 删除登录状态或 token
    localStorage.removeItem('userLoggedIn');

    // 跳转到登录页面
    router.push({ name: 'Login' });
}
</script>