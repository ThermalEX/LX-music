<template>
    <div class="playBox">
        <div class="playBoxLeft">
            <div class="record" :class="{ rotating: status === 'playing' }" @click="togglePlay">
                <div class="record1">
                    <div class="record2">
                        <div>
                            <img v-if="picUrl" :src="picUrl" alt="封面图" />
                            <svg v-else-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="50px"
                                viewBox="0 -960 960 960" width="50px" fill="#202020">
                                <path
                                    d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z" />
                            </svg>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960"
                                width="50px" fill="#f6f6f6">
                                <path
                                    d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="songName" class="songInfo">
                <p>{{ songName }}</p>
                <p>{{ singer }}</p>
                <p>{{ albumName }}</p>
            </div>
            <div v-else class="songInfo">
                <p>Waiting for 🔗...</p>
            </div>
        </div>
        <div class="playBoxRight">
            <div class="lyric-wrapper">
                <ul class="lyc-content" ref="lyricContent">
                    <li v-for="(lyric, index) in lyrics" :key="index"
                        :class="{ 'active': currentLyricIndex === index }">
                        {{ lyric.text }}
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject, watch } from 'vue';
import { useStore } from 'vuex'; // 引入 useStore 钩子
import axios from 'axios';  // 使用 axios 来发送请求

const isDarkMode = inject('isDarkMode');

const store = useStore();
const togglePlay = () => {
    store.dispatch('togglePlay');
};

// 响应式变量
const status = ref('');
const songName = ref('');
const singer = ref('');
const albumName = ref('');
const duration = ref(0);
const progress = ref(0);
const picUrl = ref('');

// 定义一个更新状态的函数
const updatePlayerStatus = () => {
    const playerStatus = store.state.playerStatus; // 从 Vuex 获取 playerStatus
    status.value = playerStatus[0];
    songName.value = playerStatus[1];
    singer.value = playerStatus[2];
    albumName.value = playerStatus[3];
    duration.value = playerStatus[4];
    progress.value = playerStatus[5];
    picUrl.value = playerStatus[6];
};

// 存储歌词和时间戳
const lyrics = ref([]);
const lyricTimes = ref([]);
const currentLyricIndex = ref(0); // 当前歌词的索引
const lastUpdateTime = ref(0); // 上次更新时间，用于控制更新频率

// 获取歌词并存储到 store 中
const fetchLyrics = async () => {
    try {
        const response = await axios.get('http://127.0.0.1:23330/status?filter=lyric');  // 请求歌词接口
        const rawLyrics = response.data.lyric;  // 假设接口返回的歌词字段为 lyric
        // 解析歌词文本
        parseLyrics(rawLyrics)
    } catch (error) {
        console.error('获取歌词失败:', error);
    }
};

// 解析歌词文本成数组，包含时间戳和歌词
const parseLyrics = (rawLyrics) => {
    if (typeof rawLyrics !== 'string') {
        console.error('Expected rawLyrics to be a string, but got', typeof rawLyrics);
        return;
    }

    const lines = rawLyrics.trim().split('\n');
    const lyricsArray = [];
    lines.forEach(line => {
        const timeMatch = line.match(/\[(\d{2}):(\d{2}\.\d{1,3})\]/); // 匹配时间戳
        if (timeMatch) {
            const minute = parseInt(timeMatch[1]);
            const second = parseFloat(timeMatch[2]);
            const timeInSeconds = minute * 60 + second;
            const lyricText = line.split(']')[1].trim();
            lyricsArray.push({ time: timeInSeconds, text: lyricText });           
            lyricTimes.value.push(timeInSeconds);
        }
    });
    lyrics.value = lyricsArray;
};

// 更新歌词滚动
const updateLyric = () => {
    const currentTime = progress.value;

    // 每次更新时确保不重复处理
    if (Math.abs(currentTime - lastUpdateTime.value) > 0.01) { // 允许每1毫秒更新一次
        lastUpdateTime.value = currentTime;

        // 使用二分查找找到当前歌词的索引
        const index = binarySearch(lyricTimes.value, currentTime);
        currentLyricIndex.value = index;

        // 平滑滚动歌词
        scrollLyric(index);
    }
};

// 歌词滚动动画
const scrollLyric = (index) => {
    const lyricHeight = 35; // 每行歌词的高度
    const lyricOffset = -lyricHeight * index + 250;
    const lyricContent = document.querySelector('.lyc-content');
    lyricContent.style.top = `${lyricOffset}px`; // 更新歌词的位置
};

// 二分查找
const binarySearch = (arr, target, left = 0, right = arr.length - 1) => {
    if (left > right) return left - 1;
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] > target) {
        return binarySearch(arr, target, left, mid - 1);
    } else {
        return binarySearch(arr, target, mid + 1, right);
    }
};

// 监听进度变化
watch(
    [() => progress.value, () => songName.value], // 监听 progress 和 songName
    ([newProgress, newSongName], [oldProgress, oldSongName]) => {
        // 如果 progress 变化
        if (newProgress !== oldProgress) {
            updateLyric(); // 每次进度变化时更新歌词
        }

        // 如果 songName 变化
        if (newSongName !== oldSongName) {
            lyrics.value = [];
            lyricTimes.value = [];
            currentLyricIndex.value = 0; // 当前歌词的索引
            lastUpdateTime.value = 0; // 上次更新时间，用于控制更新频率
            setTimeout(() => {
                fetchLyrics(); // 获取并解析歌词
            }, 300);
            setTimeout(() => {
                updateLyric(); // 更新歌词
            }, 300);
        }
    }
);


// 定时获取数据
let intervalId = null;
onMounted(() => {
    intervalId = setInterval(updatePlayerStatus, 30);
    fetchLyrics(); // 获取并解析歌词
    updateLyric(); // 初始化时立即更新歌词
});

// 组件卸载时清除定时器
onUnmounted(() => {
    if (intervalId) {
        clearInterval(intervalId);
    }
});

</script>

<style scoped>
* {
    padding: 0;
    margin: 0;
}

.playBox {
    position: absolute;
    top: 11%;
    left: 20.5%;
    width: 79%;
    height: 78%;
    box-shadow: var(--slide2-shadow) 0px 0px 10px 2px;
    border-radius: 15px;
    overflow: hidden;
}

.playBoxLeft {
    position: absolute;
    margin: 1.23% 0 0 1.3%;
    border-radius: 15px;
    top: 0;
    height: 95.5%;
    width: 33%;
    background-color: var(--base-color-littleOP);
    box-shadow: var(--slide2-shadow) 0px 0px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    /* 保证 record 固定位置 */
}

.record {
    width: 260px;
    height: 260px;
    margin-top: 40px;
    /* 可以调整 */
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: transform 1s ease-in-out;
    animation: rotateRecord 5s linear infinite;
    animation-play-state: paused;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: var(--slide2-shadow) 0px 0px 8px;
}

.record.rotating {
    animation-play-state: running;
}

@keyframes rotateRecord {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.record1 {
    width: 245px;
    height: 245px;
    border-radius: 50%;
    background: linear-gradient(to right top,
            rgb(0, 0, 0) 0%,
            rgb(38, 38, 38) 25%,
            rgb(65, 65, 65) 50%,
            rgb(38, 38, 38) 75%,
            rgb(0, 0, 0) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.record2 {
    width: 170px;
    height: 170px;
    border-radius: 50%;
    display: flex;
    /* 使用 flexbox */
    align-items: center;
    /* 垂直居中 */
    justify-content: center;
    /* 水平居中 */
    overflow: hidden;
}

.record2 div {
    background-color: black;
    width: 170px;
    height: 170px;
    display: flex;
    /* 使用 flexbox */
    align-items: center;
    /* 垂直居中 */
    justify-content: center;
    /* 水平居中 */
}

.record2 img {
    height: 100%;
    ;
    /* 或者设为height: 100%;，根据需求调整 */
    object-fit: cover;
    /* 确保图片保持比例并填满容器 */
}

.songInfo {
    position: absolute;
    top: 55%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 92%;
    font-size: 17px;
    text-align: center;
}

.songInfo p {
    margin-bottom: 10px;
}

.songInfo p:first-child {
    font-size: 35px;
    margin-top: 26px;
    margin-bottom: 26px;
    font-weight: 600;
    text-shadow: var(--slide2-shadow) 3px 3px 3px;
}

.playBoxRight {
    position: absolute;
    margin: 1.23% 0 0 1.3%;
    border-radius: 15px;
    top: 0;
    left: 34.5%;
    height: 95.5%;
    width: 63%;
    overflow: hidden;
    background-color: var(--base-color-littleOP);
    box-shadow: var(--slide2-shadow) 0px 0px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    text-align: center;
    /* 保证 record 固定位置 */
}

.lyric-wrapper {
    width: 100%;
    height: 100%;
    color: var(--other-base-color-halfOP);
    font-size: 20px;
    font-weight: 400;
    overflow: hidden;
}

.lyc-content {
    position: relative;
    padding: 0 15px;
    margin: 0;
    list-style: none;
    transition: 0.5s;
}

.lyc-content li {
    margin: 10px 0;
}

.lyc-content li.active {
    color: var(--primary-color);
    font-size: 36px;
    text-shadow: white 0px 0px 17px;
    font-weight: 600;
}
</style>