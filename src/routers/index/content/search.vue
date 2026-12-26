<template>
    <div class="search" :class="{ active: isActive }">
        <div class="title">你想听什么？今天我请客😏</div>
        <input type="text" class="input" placeholder="Search..." v-model="searchQuery" @keydown.enter="handleSearch"
            ref="inputRef">
        <button class="btn" @click="toggleSearch">
            <svg v-if="!isDarkMode" xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960"
                width="45px" fill="#202020">
                <path
                    d="M796-121 533-384q-30 26-69.96 40.5Q423.08-329 378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l264 262-44 44ZM377-389q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" height="45px" viewBox="0 -960 960 960" width="45px"
                fill="#f6f6f6">
                <path
                    d="M796-121 533-384q-30 26-69.96 40.5Q423.08-329 378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l264 262-44 44ZM377-389q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Z" />
            </svg>
        </button>
        <div class="tip">CLICK IT - AND INPUT SOMETHING - THEN ENTER👻</div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'
import { useStore } from 'vuex';

const store = useStore();

const isDarkMode = inject('isDarkMode');

const isActive = ref(false)
const searchQuery = ref(''); // 存储搜索框的内容
const inputRef = ref(null)

const toggleSearch = () => {
    isActive.value = !isActive.value
    if (isActive.value) {
        inputRef.value.focus()
    }
}

// 按下回车键时触发搜索
const handleSearch = () => {
    store.dispatch('searchAndPlaySong', { songName: searchQuery.value })
};

const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isActive.value) {
        isActive.value = false
    }
}

onMounted(() => {
    window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
})
</script>


<style scoped>
* {
    box-sizing: border-box;
}

.search {
    position: relative;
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

.title {
    margin-top: -15%;
    margin-bottom: 50px;
    font-size: 50px;
    text-shadow: var(--slide2-shadow) 0px 0px 40px;
    transition: all 0.3s ease;
}

.tip {
    position: absolute;
    bottom: 10%;
    font-size: 20px;
    color: var(--other-base-color-halfOP);
}

.search .input {
    background-color: var(--base-color);
    border: 0;
    font-size: 30px;
    padding: 30px;
    height: 80px;
    width: 80px;
    border-radius: 40px;
    transition: width 0.2s ease;
    color: var(--text-color);
    transition: all 0.3s ease;
}

.input::placeholder {
    color: var(--other-base-color-halfOP);
}

.btn {
    background-color: var(--base-color);
    border: 0;
    cursor: pointer;
    font-size: 24px;
    height: 80px;
    width: 80px;
    margin: -80px;
    border-radius: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
}

.btn:focus,
.input:focus {
    outline: none;
}

.input {
    border-radius: 25px;
}

.input:hover {
    background-color: var(--variant-color1);
}

.btn:hover {
    background-color: var(--variant-color1);
}

.search.active .input {
    margin-left: -100px;
    width: 400px;
}

.search.active .btn {
    transform: translateX(200px);
}

.search.active .title {
    font-size: 60px;
}
</style>