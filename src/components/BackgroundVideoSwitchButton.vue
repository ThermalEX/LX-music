<template>
    <button class="background-video-switch" @click="switchVideo">
        <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#202020">
            <path
                d="M200-120q-33 0-56.5-23.5T120-200v-240h80v240h240v80H200Zm320 0v-80h240v-240h80v240q0 33-23.5 56.5T760-120H520ZM240-280l120-160 90 120 120-160 150 200H240ZM120-520v-240q0-33 23.5-56.5T200-840h240v80H200v240h-80Zm640 0v-240H520v-80h240q33 0 56.5 23.5T840-760v240h-80Zm-140-40q-26 0-43-17t-17-43q0-26 17-43t43-17q26 0 43 17t17 43q0 26-17 43t-43 17Z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
            fill="#f6f6f6">
            <path
                d="M200-120q-33 0-56.5-23.5T120-200v-240h80v240h240v80H200Zm320 0v-80h240v-240h80v240q0 33-23.5 56.5T760-120H520ZM240-280l120-160 90 120 120-160 150 200H240ZM120-520v-240q0-33 23.5-56.5T200-840h240v80H200v240h-80Zm640 0v-240H520v-80h240q33 0 56.5 23.5T840-760v240h-80Zm-140-40q-26 0-43-17t-17-43q0-26 17-43t43-17q26 0 43 17t17 43q0 26-17 43t-43 17Z" />
        </svg>
    </button>
</template>

<script setup>
import { inject, computed } from 'vue';
import { useStore } from 'vuex';

const isDarkMode = inject('isDarkMode'); // 假设父组件使用 provide 提供了这个值
const store = useStore(); // 使用 vuex store

// 计算属性，读取当前背景视频的索引
const videoActiveIndex = computed(() => store.state.backgroundVideoIndex);

// 切换视频的函数
const switchVideo = () => {
    // 获取当前的视频索引
    let newIndex = videoActiveIndex.value < 5 ? videoActiveIndex.value + 1 : 0;

    // 使用 store.dispatch 来分发 action
    store.dispatch('changeBackgroundVideo', newIndex); // 假设你有一个名为 'changeBackgroundVideo' 的 action
};
</script>