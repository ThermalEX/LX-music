<template>
    <button class="terminal-btn" @click="ShowTerminal(); handleTerminalClick()">
        <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#202020">
            <path
                d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H160v400Zm140-40-56-56 103-104-104-104 57-56 160 160-160 160Zm180 0v-80h240v80H480Z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#f6f6f6">
            <path
                d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H160v400Zm140-40-56-56 103-104-104-104 57-56 160 160-160 160Zm180 0v-80h240v80H480Z" />
        </svg>
    </button>
    <!-- 弹窗 -->
    <div v-if="showTerminal || isExiting" class="terminal"
        :class="{ 'exit-animation': isExiting, 'background-exiting': isExiting }" @click.self="handleClose">
        <div class="terminal-content" :class="{ 'exit-animation': isExiting }">
            <div class="terminalBar">
                <svg @click="test" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                    width="35px" fill="#202020">
                    <path
                        d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H160v400Zm140-40-56-56 103-104-104-104 57-56 160 160-160 160Zm180 0v-80h240v80H480Z" />
                </svg>

                <svg @click="cleanMessages" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                    width="30px" fill="#434343">
                    <path
                        d="m376-300 104-104 104 104 56-56-104-104 104-104-56-56-104 104-104-104-56 56 104 104-104 104 56 56Zm-96 180q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520Zm-400 0v520-520Z" />
                </svg>

                <div @click="toggleId">
                    <svg v-if="showId" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                        width="30px" fill="#2592e5">
                        <path
                            d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="30px"
                        fill="#a8a8a8">
                        <path
                            d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
                    </svg>
                </div>

                <svg @click="closeTerminal" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                    width="30px" fill="#e2381a">
                    <path
                        d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
                </svg>
            </div>

            <div class="output-box">
                <ul>
                    <li v-for="(message, index) in messages" :key="index">
                        <div>
                            <!-- 如果 showId 为 true，显示 id，否则不显示 -->
                            <span v-if="showId">ID: {{ message.id }}&nbsp;&nbsp;|&nbsp;&nbsp;INFO: </span>
                            {{ message.text }}
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { inject, ref, computed } from 'vue';
import { useStore } from 'vuex';

// 获取 Vuex store
const store = useStore();
const isDarkMode = inject('isDarkMode');

const showTerminal = computed(() => store.state.showTerminal); // 控制弹窗显示和隐藏
const ShowTerminal = () => {
    store.dispatch('changeShowTerminal', true)
}
const isExiting = ref(false); // 控制退出动画的状态

// 关闭弹窗时触发的函数
const closeTerminal = () => {
    isExiting.value = true; // 开始退出动画
    setTimeout(() => {
        store.dispatch('changeShowTerminal', false) // 动画完成后隐藏弹窗
        isExiting.value = false; // 重置退出动画状态
    }, 500); // 设置与动画时长一致的延迟
};

// 点击遮罩区域关闭弹窗
const handleClose = () => {
    if (!isExiting.value) {
        closeTerminal();
    }
};

// 使用 computed 来访问 Vuex store 中的 messages 状态
const messages = computed(() => store.state.messages);

// 发送消息的方法
const test = async () => {
    const msg = "Administratorsdmin, welcome to the Terminal🥰 ";
    // 使用 await 来等待 dispatch 完成
    await store.dispatch('addMessage', msg);  // 调用 Vuex action 来添加消息
};


// 切换显示 id 的状态
const showId = ref(false);
const toggleId = () => {
    showId.value = !showId.value;
};

// 清空消息
const cleanMessages = () => {
    store.dispatch('cleanMessages')
};

const hasTriggeredTest = ref(false); // 新增的状态，控制 test 只触发一次
// 处理 terminal-btn 点击事件
const handleTerminalClick = () => {
    if (!hasTriggeredTest.value) {
        test();  // 如果还没有触发过 test，调用 test 方法
        hasTriggeredTest.value = true;  // 设置状态，确保只执行一次
    }
    // 这里可以继续执行其他的逻辑
};

</script>


<style scoped>
/* 背景遮罩 */
.terminal {
    position: fixed;
    top: 0px;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0);
    /* 初始透明 */
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    animation: fadeInBackground 0.3s ease-out forwards;
    /* 背景出现动画 */
}

/* 弹窗内容 */
.terminal-content {
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    flex-direction: column;
    /* 主轴垂直排列 */
    backdrop-filter: blur(15px);
    /* 高斯模糊 */
    box-shadow: var(--other-base-background) 0px 22px 70px 4px;
    color: white;
    border-radius: 15px;
    width: 800px;
    height: 500px;
    overflow: hidden;
    text-align: center;
    /* 初始从右侧滑入的动画 */
    animation: slideInFromRight 0.3s ease-out forwards;
}

/* 给输出区域添加滚动条 */
.output-box {
    max-height: 100%;
    overflow-y: auto;
    padding: 10px;
    color: #fff;
}

.output-box ul {
    float: left;
}

li {
    font-family: 'Quicksand', Arial;
    overflow-wrap: break-word;
    /* 单词超出时换行 */
    word-wrap: break-word;
    /* 强制单词在行末换行 */
    word-break: break-word;
    /* 防止长单词溢出 */
    white-space: normal;
    /* 允许文本在超出时换行 */
    text-align: left;
    /* 让文本从左对齐 */
    padding-bottom: 10px;
}

.terminalBar {
    height: 40px;
    width: 100%;
    background-color: rgb(210, 210, 210);
}

.terminalBar svg:first-child {
    float: left;
    margin-left: 20px;
}

.terminalBar svg:nth-child(2) {
    float: left;
    margin-left: 20px;
}

.terminalBar div {
    float: left;
}

.terminalBar svg:last-child {
    float: right;
    margin-right: 20px;
}

/* 弹窗关闭时的动画 */
.exit-animation {
    animation: slideOutToLeft 0.3s ease-out forwards;
}

/* 背景消失时的动画 */
.background-exiting {
    animation: fadeOutBackground 0.3s ease-out forwards;
}

/* 从右往左滑入的动画 */
@keyframes slideInFromRight {
    0% {
        transform: translateX(350%);
    }

    100% {
        transform: translateX(30%);
    }
}

/* 从左往右滑出的动画 */
@keyframes slideOutToLeft {
    0% {
        transform: translateX(30%);
    }

    100% {
        transform: translateX(350%);
    }
}

/* 背景逐渐显示的动画 */
@keyframes fadeInBackground {
    0% {
        background-color: rgba(0, 0, 0, 0);
    }

    100% {
        background-color: rgba(0, 0, 0, 0.5);
    }
}

/* 背景逐渐隐藏的动画 */
@keyframes fadeOutBackground {
    0% {
        background-color: rgba(0, 0, 0, 0.5);
    }

    100% {
        background-color: rgba(0, 0, 0, 0);
    }
}
</style>