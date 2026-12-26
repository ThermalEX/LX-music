<template>
  <div>
    <ThemeSwitchButton />
    <BackgroundVideoSwitchButton />
    <LogoutButton />
    <TerminalButton />

    <div class="container">

      <transition name="fade" mode="out-in">
        <video v-if="videoList[videoActiveIndex]" :key="videoActiveIndex" class="background-video" autoplay loop muted
          playsinline>
          <source :src="videoList[videoActiveIndex].src" type="video/mp4" />
        </video>
      </transition>

      <div class="mainBox">
        <div class="navbar">
          <NavBar />
        </div>
        <div class="main-content">
          <div class="sidebar">
            <LeftList />
          </div>
          <div class="content">
            <router-link to="/Index/content"></router-link>
            <router-view></router-view>
          </div>
        </div>
        <div class="footer">
          <player />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, provide, computed } from 'vue';
import '@/assets/css/index.css'
import ThemeSwitchButton from '@/components/ThemeSwitchButton.vue';
import BackgroundVideoSwitchButton from '@/components/BackgroundVideoSwitchButton.vue';
import LogoutButton from '@/components/LogoutButton.vue'
import TerminalButton from '@/components/TerminalButton.vue';
import NavBar from '@/components/NavBar.vue'
import LeftList from '@/components/LeftList.vue'
import Player from '@/components/Player.vue';
import { useStore } from 'vuex';

const store = useStore();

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
provide('videoActiveIndex', videoActiveIndex)

const isDarkMode = computed(() => store.state.isDarkMode)
const changeMode = () => {
  store.dispatch('changeMode')
}
// 提供给子组件
provide('isDarkMode', isDarkMode);
provide('switchTheme', () => {
  // 切换模式
  changeMode();
  // 移除旧的类并添加新的类
  document.body.classList.remove(isDarkMode.value ? 'lightmode' : 'darkmode');
  document.body.classList.add(isDarkMode.value ? 'darkmode' : 'lightmode');
});
// navbar
// 定义滑动条的位置和宽度
const slide1Left = ref(0);
const slide1Width = ref(0);
const slide2Left = ref(0);
const slide2Width = ref(0);
const slide2Opacity = ref(0);
// 定义当前选中的索引
const activeIndex = ref(0);
provide('slide1Left', slide1Left)
provide('slide1Width', slide1Width)
provide('slide2Left', slide2Left)
provide('slide2Width', slide2Width)
provide('slide2Opacity', slide2Opacity)
provide('activeIndex', activeIndex)

</script>

<style scoped></style>