<template>
    <div class="PlayerBox">
        <div class="player-item">
            <div class="imgBox">
                <img v-if="picUrl" :src="picUrl" alt="Song Image">
                <svg v-else-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="61px" viewBox="0 -960 960 960"
                    width="61px" fill="#202020">
                    <path
                        d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="61px" viewBox="0 -960 960 960" width="61px"
                    fill="#f6f6f6">
                    <path
                        d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z" />
                </svg>
            </div>
        </div>
        <div class="player-item">
            <div class="song-info">
                <div v-if="songName">{{ singer }} &nbsp;-&nbsp; {{ songName }}</div>
                <div v-else>Waiting for 🔗...</div>
                <div v-if="lyricLineText" class="lyricBox">{{ lyricLineText }}</div>
                <div v-else class="lyricBox">Please wait...</div>
            </div>
        </div>
        <div class="player-item progress">
            <span id="PT" class="">{{ Ptime }} </span>
            <!-- 进度条 -->
            <input type="range" min="0" :max="duration" v-model="progress" @mousemove="handleMouseMove"
                @mouseup="handleMouseUp" @mouseleave="handleMouseLeave" @mouseover="handleMouseOver"
                @mousedown="handleMouseDown" class="progress-bar" />
            <span id="DT">{{ Dtime }}</span>
        </div>
        <div class="player-item buttonsBox">
            <!-- collectSong button -->
            <div @click="collectSong">
                <svg v-if="!isDarkMode & !collect" xmlns="http://www.w3.org/2000/svg" height="30px"
                    viewBox="0 -960 960 960" width="30px" fill="#202020">
                    <path
                        d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" />
                </svg>
                <svg v-else-if="!collect" xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960"
                    width="30px" fill="#f6f6f6">
                    <path
                        d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" />
                </svg>
                <svg v-else-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960"
                    width="30px" fill="#ee4433">
                    <path
                        d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px"
                    fill="#ee4433">
                    <path
                        d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z" />
                </svg>
            </div>
            <!-- Control button -->
            <div @click="previousSong">
                <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960"
                    width="45px" fill="#202020">
                    <path d="M220-240v-480h80v480h-80Zm520 0L380-480l360-240v480Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960" width="45px"
                    fill="#f6f6f6">
                    <path d="M220-240v-480h80v480h-80Zm520 0L380-480l360-240v480Z" />
                </svg>
            </div>
            <div @click="togglePlay">
                <svg v-if="!isDarkMode & status === 'playing'" xmlns="http://www.w3.org/2000/svg" height="45px"
                    viewBox="0 -960 960 960" width="45px" fill="#202020">
                    <path d="M560-200v-560h160v560H560Zm-320 0v-560h160v560H240Z" />
                </svg>
                <svg v-else-if="status === 'playing'" xmlns="http://www.w3.org/2000/svg" height="45px"
                    viewBox="0 -960 960 960" width="45px" fill="#f6f6f6">
                    <path d="M560-200v-560h160v560H560Zm-320 0v-560h160v560H240Z" />
                </svg>
                <svg v-else-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960"
                    width="45px" fill="#202020">
                    <path d="M320-200v-560l440 280-440 280Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960" width="45px"
                    fill="#f6f6f6">
                    <path d="M320-200v-560l440 280-440 280Z" />
                </svg>

            </div>
            <div @click="nextSong">
                <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960"
                    width="45px" fill="#202020">
                    <path d="M660-240v-480h80v480h-80Zm-440 0v-480l360 240-360 240Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960" width="45px"
                    fill="#f6f6f6">
                    <path d="M660-240v-480h80v480h-80Zm-440 0v-480l360 240-360 240Z" />
                </svg>
            </div>
            <div @click="dislikeSong">
                <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960"
                    width="30px" fill="#202020">
                    <path
                        d="M620-520q25 0 42.5-17.5T680-580q0-25-17.5-42.5T620-640q-25 0-42.5 17.5T560-580q0 25 17.5 42.5T620-520Zm-280 0q25 0 42.5-17.5T400-580q0-25-17.5-42.5T340-640q-25 0-42.5 17.5T280-580q0 25 17.5 42.5T340-520Zm140 100q-68 0-123.5 38.5T276-280h66q22-37 58.5-58.5T480-360q43 0 79.5 21.5T618-280h66q-25-63-80.5-101.5T480-420Zm0 340q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px"
                    fill="#f6f6f6">
                    <path
                        d="M620-520q25 0 42.5-17.5T680-580q0-25-17.5-42.5T620-640q-25 0-42.5 17.5T560-580q0 25 17.5 42.5T620-520Zm-280 0q25 0 42.5-17.5T400-580q0-25-17.5-42.5T340-640q-25 0-42.5 17.5T280-580q0 25 17.5 42.5T340-520Zm140 100q-68 0-123.5 38.5T276-280h66q22-37 58.5-58.5T480-360q43 0 79.5 21.5T618-280h66q-25-63-80.5-101.5T480-420Zm0 340q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue';
import { useStore } from 'vuex'; // 引入 useStore 钩子
import axios from 'axios';

const isDarkMode = inject('isDarkMode');

const store = useStore();

const status = ref(''); // 播放状态：playing/paused
const songName = ref('');
const singer = ref('');
const albumName = ref('');
const duration = ref(0);
const progress = ref(0);
const picUrl = ref('');
const lyricLineText = ref('')
const collect = ref()
const Dtime = ref('')
const Ptime = ref('')

const collectSong = () => {
    // 将 songName 和 collect 包装成一个对象传递
    store.dispatch('collectSong', { songName: songName.value, collect: collect.value });
}
const previousSong = () => {
    store.dispatch('previousSong')
}
const togglePlay = () => {
    store.dispatch('togglePlay')
}
const nextSong = () => {
    store.dispatch('nextSong')
}
const dislikeSong = () => {
    store.dispatch('dislikeSong')
}

const convertProgressToTime = (progress) => {
    const minutes = Math.floor(progress / 60);  // 计算分钟数
    const seconds = Math.floor(progress % 60);  // 计算秒数，去掉小数点
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

// 请求播放器状态
const fetchPlayerStatus = async () => {
    try {
        const response = await axios.get('http://127.0.0.1:23330/status?filter=status,name,singer,albumName,picUrl,duration,progress,lyricLineText,collect');
        const data = response.data;

        // 更新状态信息
        status.value = data.status;
        songName.value = data.name;
        singer.value = data.singer;
        albumName.value = data.albumName;
        duration.value = data.duration;
        picUrl.value = data.picUrl;
        lyricLineText.value = data.lyricLineText;
        collect.value = data.collect;

        // 更新总时长 Dtime
        Dtime.value = convertProgressToTime(duration.value);

        // 如果没有拖动，才更新播放进度
        if (!isDragging.value) {
            Ptime.value = convertProgressToTime(data.progress);
            progress.value = data.progress;
        }

        // 将播放器状态存入 Vuex
        const playerStatus = [
            status.value,
            songName.value,
            singer.value,
            albumName.value,
            duration.value,
            progress.value,
            picUrl.value,
            lyricLineText.value,
            collect.value,
            Dtime.value,
            Ptime.value,
        ];
        store.dispatch('updatePlayerStatus', playerStatus);
    } catch (error) {
        console.error('无法获取播放器状态:', error);
    }
};

// 定时查询播放器状态
let intervalId = null;
const startFetching = () => {
    intervalId = setInterval(fetchPlayerStatus, 30); // 每秒刷新一次
};

const handleKeydown = (event) => {
    // 先判断空格键，空格键不需要Ctrl键
    if (event.keyCode === 32) {
        store.dispatch('togglePlay');
    }

    // 判断Ctrl + 左箭头键
    if (event.ctrlKey && event.key === 'ArrowLeft') {
        store.dispatch('previousSong');
    }

    // 判断Ctrl + 右箭头键
    if (event.ctrlKey && event.key === 'ArrowRight') {
        store.dispatch('nextSong');
    }
};



const draggingProgress = ref(0);
const isDragging = ref(false); // 标记是否正在拖动

const handleMouseOver = (event) => {
    isDragging.value = true; // 标记为拖动状态
    const rect = event.target.getBoundingClientRect(); // 获取进度条的尺寸
    let newProgress = ((event.clientX - rect.left) / rect.width) * duration.value; // 根据鼠标位置计算新进度
    newProgress = Math.min(Math.max(newProgress, 0), duration.value);
    draggingProgress.value = newProgress;
    Ptime.value = convertProgressToTime(newProgress); // 更新临时时间显示
    const PT = document.querySelector('#PT');
    PT.classList.add('active');
}

const handleMouseDown = (event) => {
    isDragging.value = true; // 标记为拖动状态
    const rect = event.target.getBoundingClientRect(); // 获取进度条的尺寸
    let newProgress = ((event.clientX - rect.left) / rect.width) * duration.value; // 根据鼠标位置计算新进度
    newProgress = Math.min(Math.max(newProgress, 0), duration.value);
    draggingProgress.value = newProgress;
    Ptime.value = convertProgressToTime(newProgress); // 更新临时时间显示
}

// 鼠标移动时更新临时进度
const handleMouseMove = (event) => {
    const rect = event.target.getBoundingClientRect(); // 获取进度条的尺寸
    let newProgress = ((event.clientX - rect.left) / rect.width) * duration.value; // 根据鼠标位置计算新进度
    newProgress = Math.min(Math.max(newProgress, 0), duration.value);
    draggingProgress.value = newProgress;
    Ptime.value = convertProgressToTime(newProgress); // 更新临时时间显示
};

const handleMouseLeave = () => {
    isDragging.value = false; // 取消拖动状态
    let newProgress = draggingProgress.value; // 使用临时进度值
    const newTime = convertProgressToTime(newProgress);
    Ptime.value = newTime; // 更新Ptime为最终的拖动结果
    const PT = document.querySelector('#PT');
    PT.classList.remove('active');
};

const handleMouseUp = () => {
    isDragging.value = false; // 取消拖动状态
    let newProgress = draggingProgress.value; // 使用临时进度值
    const newTime = convertProgressToTime(newProgress);
    store.dispatch('seekToProgress', newTime);  // 更新进度
    Ptime.value = newTime; // 更新Ptime为最终的拖动结果
};

// 在组件挂载时开始定时请求
onMounted(() => {
    startFetching();
    window.addEventListener('keydown', handleKeydown); // 绑定事件
});

// 在组件卸载时停止定时请求
onUnmounted(() => {
    if (intervalId) {
        clearInterval(intervalId);
    };
    window.removeEventListener('keydown', handleKeydown); // 清除事件
});

</script>

<style lang="scss" scoped>
.PlayerBox {
    position: fixed;
    display: flex;
    margin-bottom: 5px;
    width: 99%;
    height: 9%;
    box-shadow: var(--slide2-shadow) 0px 0px 8px;
    border-radius: 15px;
    background-color: var(--base-color-littleOP);
    overflow: hidden;
}

.player-item {
    display: flex;
    align-items: center;
    justify-content: center;
}

.PlayerBox>.player-item:nth-child(1) {
    flex: 1;
}

.PlayerBox>.player-item:nth-child(2),
.PlayerBox>.player-item:nth-child(3) {
    flex: 6;
}

.PlayerBox>.player-item:nth-child(4) {
    flex: 4;
}

.PlayerBox>.player-item:nth-child(2) {
    align-items: center;
    justify-content: normal;
}

.song-info {
    padding-left: 5px;
    display: flex;
    flex-direction: column;
    /* 上下排列 */
    align-items: flex-start;
    /* 左对齐 */
    justify-content: center;
    /* 垂直居中 */
    height: 100%;
    /* 填充父容器的高度 */
    text-align: left;
    /* 确保文本左对齐 */
    font-size: 15px;
    line-height: 15px;
    color: var(--text-color);
    letter-spacing: 0.3px;
}

.lyricBox {
    margin-top: 8px;
    color: var(--other-base-color-halfOP);
}

.imgBox {
    height: 61px;
    width: 61px;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    justify-content: center;
    border: 2px solid var(--other-base-color-halfOP);
    background-color: var(--other-base-background)
}

.buttonsBox div {
    width: 55px;
    height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* 样式自定义 */
.progress-bar {
    width: 100%;
}

.progress span {
    color: var(--other-base-color-halfOP);
}

#PT {
    margin-left: 15px;
    margin-right: 10px;
}

#DT {
    margin-left: 10px;
}

.active {
    text-shadow: var(--text-color) 0px 0px 3px;
}
</style>
