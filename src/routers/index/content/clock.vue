<template>
    <div class="clockBox">
        <div id="clock" @dblclick="goToClearTime">
            <p class="date">{{ date }}</p>
            <p class="time">{{ time }}</p>
            <p class="text">made by ThermalEX :)</p>
        </div>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';  // 引入 useRouter
const router = useRouter();  // 获取 router 实例

// 双击跳转到 cleartime 页面
const goToClearTime = () => {
    router.push('/cleartime'); // 跳转到 /cleartime 路由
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

onMounted(() => {
    const timer = setInterval(() => {
        updateTime()
    }, 10)

    // 组件卸载时清除定时器
    onUnmounted(() => {
        clearInterval(timer)
    })
})

</script>


<style scoped>
.clockBox {
    display: flex;
    /* 使用 flexbox 布局 */
    flex-direction: column;
    /* 垂直排列子元素 */
    justify-content: center;
    /* 垂直方向上居中对齐 */
    align-items: center;
    /* 水平方向上居中对齐 */
    position: absolute;
    top: 11%;
    left: 20.5%;
    width: 79%;
    height: 78%;
    box-shadow: var(--slide2-shadow) 0px 0px 10px 2px;
    border-radius: 15px;
    overflow: hidden;
}

#clock {
    font-family: 'Quicksand', Arial;
    color: var(--text-color);
    text-align: center;
    text-shadow: 0 0 20px var(--variant-color1), 0 0 20px var(--variant-color2);
}

.time {
    letter-spacing: 0.05em;
    font-size: 80px;
    padding: 5px 0;
    font-weight: bold;
}

.date {
    letter-spacing: 0.1em;
    font-style: 30px;
    font-weight: bold;
}

.text {
    letter-spacing: 0.1em;
    font-size: 18px;
    padding: 20px 0 0 0;
    font-weight: bold;
}
</style>