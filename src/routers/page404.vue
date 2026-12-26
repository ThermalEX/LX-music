<template>
    <div class="page404content">
        <img src="@/assets/picture/404bg.png" alt="" class="bg404">
        <div class="page-404">
            <h1>404</h1>
            <p>You are lost this page</p>
            <p class="info">
                You haven't logged in yet, please log in first to access the website.
            </p>
            <p class="info">
                you've reached the edge of universe.The Page you've requested , can't befound. Don't Worry , you can
                return to previous page.
            </p>
            <button @click="goToLogin" class="go-login btn">LOGIN</button>
            <button @click="goBack" class="btn">BACK</button>
        </div>
        <div class="astronaut">
            <img src="@/assets/picture/astronaut.png" class="astronaut-img" alt="">
        </div>
    </div>
</template>

<script setup>
    import '@/assets/css/page404.scss';
    import { useRouter } from 'vue-router';

    const router = useRouter();

    const goToLogin = () => {
        router.push('/login'); // 跳转到登录页面
    }

    const goBack = () => {
        if (window.history.length > 1) {
            router.back(); // 返回上一页
        } else {
            window.open('', '_blank');
        }
    }
</script>

<style scoped>

</style>