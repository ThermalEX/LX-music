<template>
    <div class="testBox">
        <router-link to="/index/content/home/homeplay">
            <div class="emoji">{{ Emoji }}</div>
        </router-link>

        <button class="btn button1" @click="test">
            <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                width="40px" fill="#202020">
                <path
                    d="M760-120q-39 0-70-22.5T647-200H440q-66 0-113-47t-47-113q0-66 47-113t113-47h80q33 0 56.5-23.5T600-600q0-33-23.5-56.5T520-680H313q-13 35-43.5 57.5T200-600q-50 0-85-35t-35-85q0-50 35-85t85-35q39 0 69.5 22.5T313-760h207q66 0 113 47t47 113q0 66-47 113t-113 47h-80q-33 0-56.5 23.5T360-360q0 33 23.5 56.5T440-280h207q13-35 43.5-57.5T760-360q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-680q17 0 28.5-11.5T240-720q0-17-11.5-28.5T200-760q-17 0-28.5 11.5T160-720q0 17 11.5 28.5T200-680Z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px"
                fill="#f6f6f6">
                <path
                    d="M760-120q-39 0-70-22.5T647-200H440q-66 0-113-47t-47-113q0-66 47-113t113-47h80q33 0 56.5-23.5T600-600q0-33-23.5-56.5T520-680H313q-13 35-43.5 57.5T200-600q-50 0-85-35t-35-85q0-50 35-85t85-35q39 0 69.5 22.5T313-760h207q66 0 113 47t47 113q0 66-47 113t-113 47h-80q-33 0-56.5 23.5T360-360q0 33 23.5 56.5T440-280h207q13-35 43.5-57.5T760-360q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-680q17 0 28.5-11.5T240-720q0-17-11.5-28.5T200-760q-17 0-28.5 11.5T160-720q0 17 11.5 28.5T200-680Z" />
            </svg>
        </button>
        <div>点击按钮测试链接</div>
        <div v-if="songName">
            <router-link to="/index/content/home/homeplay">
                <button class="btn button2">
                    <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                        width="40px" fill="#202020">
                        <path
                            d="M268-240 42-466l57-56 170 170 56 56-57 56Zm226 0L268-466l56-57 170 170 368-368 56 57-424 424Zm0-226-57-56 198-198 57 56-198 198Z" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px"
                        fill="#f6f6f6">
                        <path
                            d="M268-240 42-466l57-56 170 170 56 56-57 56Zm226 0L268-466l56-57 170 170 368-368 56 57-424 424Zm0-226-57-56 198-198 57 56-198 198Z" />
                    </svg>
                </button>
            </router-link>
        </div>
        <div v-else>
            <button class="btn button2" @click="togglePlay">
                <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960"
                    width="40px" fill="#202020">
                    <path
                        d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-84 31.5-156.5T197-763l56 56q-44 44-68.5 102T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-67-24.5-125T707-707l56-56q54 54 85.5 126.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-40-360v-440h80v440h-80Z" />
                </svg>

                <svg v-else xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px"
                    fill="#f6f6f6">
                    <path
                        d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-84 31.5-156.5T197-763l56 56q-44 44-68.5 102T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-67-24.5-125T707-707l56-56q54 54 85.5 126.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-40-360v-440h80v440h-80Z" />
                </svg>
            </button>
        </div>
    </div>
</template>

<script setup>

import { ref, inject } from 'vue';
import axios from 'axios';
import { useStore } from 'vuex';

const isDarkMode = inject('isDarkMode');

const store = useStore();

const togglePlay = () => {
    store.dispatch('togglePlay')
}

const status = ref('');
const songName = ref('');
const singer = ref('');
const albumName = ref('');
const duration = ref(0);
const progress = ref(0);
const picUrl = ref('');
const lyricLineText = ref('')
const collect = ref()

const msg = ref([
    ("Status:" + status.value),
    ("SongName:" + songName.value),
    ("Singer:" + singer.value),
    ("AlbumName:" + albumName.value),
    ("Duration:" + duration.value),
    ("Progress:" + progress.value),
    ("PicUrl:" + picUrl.value),
    ("Collect:" + collect.value),
    ("LyricLineText:" + lyricLineText.value),
    ('---------------------------------------✅Info✅----------------------------------------')
])

const testLX = async () => {
    try {
        const response = await axios.get('http://127.0.0.1:23330/status?filter=status,name,singer,albumName,picUrl,duration,progress,collect,lyricLineText');

        // 打印整个响应数据
        console.log('完整响应数据:', response);

        const data = response.data;

        // 更新播放器状态相关数据
        status.value = data.status;
        songName.value = data.name;
        singer.value = data.singer;
        albumName.value = data.albumName;
        duration.value = data.duration;
        progress.value = data.progress;
        picUrl.value = data.picUrl;
        collect.value = data.collect;
        lyricLineText.value = data.lyricLineText;

        msg.value[0] = ("Status:" + status.value);
        msg.value[1] = ("SongName:" + songName.value);
        msg.value[2] = ("Singer:" + singer.value);
        msg.value[3] = ("AlbumName:" + albumName.value);
        msg.value[4] = ("Duration:" + duration.value);
        msg.value[5] = ("Progress:" + progress.value);
        msg.value[6] = ("PicUrl:" + picUrl.value);
        msg.value[7] = ("Collect:" + collect.value);
        msg.value[8] = ("LyricLineText:" + lyricLineText.value);
    } catch (error) {
        console.error('无法获取播放器状态:', error);
    }
};

let count = 0; // 用于记录已经执行的次数
const maxCount = 10; // 最大执行次数
const test = () => {
    testLX()
    setTimeout(() => {
        checkMessage()
    }, 500)
    store.dispatch('changeShowTerminal', true)
    store.dispatch('addMessage', '----------------------------------♾️Connect Test♾️----------------------------------');
    setTimeout(() => {
        const intervalId = setInterval(() => {
            count++; // 每次执行时增加计数器
            store.dispatch('addMessage', msg.value[count - 1]);
            // 当执行次数达到最大次数时，停止定时器
            if (count === maxCount) {
                clearInterval(intervalId);
                count = 0;
            }
        }, 200);
    }, 250);
};

const Emoji = ref('🤔')
const checkMessage = () => {
    if (songName.value) {
        Emoji.value = '🥰'; // 如果 songName 有值，则更新表情
    } else {
        Emoji.value = '🤒';
    }
};

</script>

<style lang="scss" scoped>
.testBox {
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

.emoji {
    font-size: 180px;
    margin-bottom: 20px;
}

.btn {
    width: 220px;
    height: 80px;
    border-radius: 40px;
    font-family: 'Quicksand', Arial;
    font-size: 50px;
    background-color: var(--base-background);
    display: flex;
    justify-content: center;
    align-items: center;
    border: 0px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    transition: all 0.3s ease;
    color: var(--text-color);
    text-decoration: none;
}

.btn:hover {
    scale: 1.1;
}

.button1 {
    margin-bottom: 10px;
}

.button2 {
    margin-top: 30px;
}

.button2 a {
    margin-bottom: 10px;
}
</style>