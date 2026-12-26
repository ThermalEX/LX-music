<template>
    <nav class="shell">
        <ul class="buttons">
            <li class="li">
                发现&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DISCOVER
                <ul>
                    <li>1 敬请期待😋</li>
                    <li>2 敬请期待😋</li>
                    <li>3 敬请期待😋</li>
                    <li>4 敬请期待😋</li>
                    <li>5 敬请期待😋</li>
                </ul>
            </li>

            <li class="li">
                歌单&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;PLAYLIST
                <ul>
                    <li @click="playSongList(1)">1 -T-E-X-A-S-喜欢的音乐</li>
                    <li @click="playSongList(2)">2 久橙灬喜欢的音乐</li>
                    <li @click="playSongList(3)">3 English songs</li>
                    <li @click="playSongList(4)">4 塞壬唱片-MSR</li>
                    <li @click="playSongList(5)">5 纯音乐BGM</li>
                    <li @click="playSongList(6)">6 她像是含苞待放的花骨朵儿</li>
                    <li @click="playSongList(7)">7 英文 燃</li>
                    <li @click="playSongList(8)">8 【Phonk】打游戏必备</li>
                </ul>
            </li>

            <li class="li">
                收藏&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FAVORITES
                <ul>
                    <li>1 没开放API🤣</li>
                    <li>2 我也没办法啊</li>
                    <li>3 没开放API🤣</li>
                    <li>4 我也没办法啊</li>
                    <li>5 没开放API🤣</li>
                </ul>
            </li>

            <li class="li">
                关于&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ABOUT
                <ul>
                    <router-link to="/index/content/about">
                        <li>About me 🤫</li>
                    </router-link>
                    <li>Made by vue</li>
                    <li>Demo 0.0.1</li>
                </ul>
            </li>
        </ul>
    </nav>
</template>

<script setup>
import { useStore } from 'vuex'; // 导入vuex store
import { ref } from 'vue';

// 定义一个数组，存放 songListId
const songListIds = ref([5020488336, 820427625, 2312721223, 7667652270, 2966766519, 2326852397, 2669325401, 9081015313]);

// 获取 Vuex store 实例
const store = useStore();

// 定义 playSongList 方法
const playSongList = (index) => {
    // 获取对应的 songListId
    const songListId = songListIds.value[index - 1];
    // 调用 store 中的 openAndPlaySongList 方法
    store.dispatch('openAndPlaySongList', songListId);
};
</script>

<style scoped>
* {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

a {
    text-decoration: none;
    color: var(--text-color);
}

.router-link-active {
    text-decoration: none;
}

.shell {
    position: fixed;
    width: 19%;
    height: 78%;
    box-shadow: var(--slide2-shadow) 0px 0px 8px;
    border-radius: 15px;
    background-color: var(--base-color-littleOP);
    overflow: hidden;
}

.buttons {
    color: var(--text-color);
    display: flex;
    /* 使用 Flexbox 布局 */
    flex-direction: column;
    /* 垂直排列 */
    height: 100%;
    /* 使容器填满父元素 */
}

.li {
    padding: 16px 25px;
    letter-spacing: 2px;
    font-family: 'Quicksand', Arial;
    font-weight: 500;
    font-size: 17px;
    text-shadow: var(--other-base-background) 2px 2px 2px;
    transition: .3s;
}

.buttons>li:hover {
    background-color: var(--variant-color2);
    box-shadow: var(--other-base-background) 0px 22px 70px 4px;
}

.li:first-child {
    margin-top: 35px;
}

.li:last-child {
    margin-bottom: 35px;
    margin-top: auto;
    /* 将“关于”项推到最底部 */
}

.li ul {
    border-radius: 15px;
    width: 0;
    height: 82%;
    padding: 60px 0;
    position: absolute;
    top: 0;
    right: 0;
    overflow: hidden;
    background-color: var(--variant-color1);
    transition: .3s;
}

.li ul li {
    padding: 16px 24px;
    transition: .3s;
}

.li:hover ul {
    width: 190px;
}

.li ul li:hover {
    background-color: var(--variant-color2);
    box-shadow: var(--other-base-background) 0px 22px 70px 4px;
}
</style>