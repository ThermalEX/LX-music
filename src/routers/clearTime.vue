<template>
    <div class="mainBox1">
        <transition name="fade" mode="out-in">
            <video v-if="videoList[videoActiveIndex]" :key="videoActiveIndex" class="background-video" autoplay loop
                muted playsinline>
                <source :src="videoList[videoActiveIndex].src" type="video/mp4" />
            </video>
        </transition>
        <div class="clockBox">
            <div id="clock" @dblclick="goToClearTime">
                <p class="date">{{ date }}</p>
                <p class="time">{{ time }}</p>
                <p class="text">made by ThermalEX :)</p>
                <p class="eggText">维什戴尔？ 唯时代尔！</p>
            </div>
        </div>
        <div class="playerDiv">
            <Player />
        </div>
    </div>
</template>

<script setup>
import Player from '@/components/Player.vue';
import { useStore } from 'vuex';

const store = useStore();
import { onMounted, onUnmounted, ref, provide, computed } from 'vue';
import { useRouter } from 'vue-router';  // 引入 useRouter
const router = useRouter();  // 获取 router 实例

// 双击跳转到 cleartime 页面
const goToClearTime = () => {
    router.push('/index/content/clock'); // 跳转到 /cleartime 路由
}

const date = ref('')
const time = ref('')

// 星期
const week = ['SUN', 'MON', 'TUES', 'WED', 'THUR', 'FEI', 'SAT']

const updateTime = () => {
    let cd = new Date()
    time.value = zerPadding(cd.getHours(), 2) + ':' + zerPadding(cd.getMinutes(), 2) + ':' + zerPadding(cd.getSeconds(), 2);
    date.value = zerPadding(cd.getFullYear(), 4) + '-' + zerPadding(cd.getMonth() + 1, 2) + '-' + zerPadding(cd.getDate(), 2) + ' ' + week[cd.getDay()]
}

const zerPadding = (num, digit) => {
    let zero = '';
    for (let i = 0; i < digit; i++) {
        zero += '0'
    }
    return (zero + num).slice(-digit)
}

let timer;

onMounted(() => {
    timer = setInterval(() => {
        updateTime();
    }, 10);
});

onUnmounted(() => {
    clearInterval(timer);
});


// 切换背景视频
import video1 from '@/assets/video/backgroundVideo1.mp4'
import video2 from '@/assets/video/backgroundVideo2.mp4'
import video3 from '@/assets/video/backgroundVideo3.mp4'
import video4 from '@/assets/video/backgroundVideo4.mp4'
import video5 from '@/assets/video/backgroundVideo5.mp4'
import video6 from '@/assets/video/backgroundVideo6.mp4'
import video7 from '@/assets/video/eggVideo.mp4'
const videoActiveIndex = computed(() => store.state.backgroundVideoIndex);
const videoList = ref([{
    src: video1,
}, {
    src: video2,
}, {
    src: video3,
}, {
    src: video4,
}, {
    src: video5,
}, {
    src: video6,
}, {
    src: video7,
}])
const isDarkMode = computed(() => store.state.isDarkMode)
provide('isDarkMode', isDarkMode);
</script>

<style lang="scss" scoped>
.mainBox1 {
    display: flex;
    justify-content: center;
    /* 水平居中 */
    align-items: center;
    /* 垂直居中 */
    height: 100vh;
    /* 设置高度为整个视口高度 */
    margin: 0;
    /* 去掉默认外边距 */
}

.eggText {
    display: none;
}

.clockBox {
    display: flex;
    /* 使用 flexbox 布局 */
    flex-direction: column;
    /* 垂直排列子元素 */
    justify-content: center;
    /* 垂直方向上居中对齐 */
    align-items: center;
    /* 水平方向上居中对齐 */
    overflow: hidden;
    position: absolute;
    width: 100%;
    height: 100%;
}

.egg {
    left: -38%;
    top: -35%;
}

.egg p {
    font-size: 20px;
}

.egg .time {
    font-size: 50px;
}

.egg .eggText {
    display: flex;
    margin-top: 20px;
    margin-left: 25px;
    font-size: 30px;
}

#clock {
    font-family: 'Quicksand', Arial;
    color: var(--text-color);
    text-align: center;
    text-shadow: 0 0 20px var(--variant-color1), 0 0 20px var(--variant-color2);
}

.time {
    letter-spacing: 0.05em;
    font-size: 120px;
    padding: 5px 0;
}

.date {
    font-weight: bold;
    letter-spacing: 0.1em;
    font-style: 30px;
}

.text {
    font-weight: bold;
    letter-spacing: 0.1em;
    font-size: 18px;
    padding: 20px 0 0 0;
}

.playerDiv {
    position: absolute;
    bottom: 30px;
}

.PlayerBox {
    width: 90%;
    height: 8%;
    bottom: 0;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: var(--base-background);
}
</style>