<template>
    <ul id="nav">
        <li>
            <router-link to="/index/content/home" @mouseover="handleMouseOver(0)" @mouseout="handleMouseOut"
                @click="handleClick(0)">
                Home
            </router-link>
        </li>
        <li>
            <router-link to="/index/content/clock" @mouseover="handleMouseOver(1)" @mouseout="handleMouseOut"
                @click="handleClick(1)">
                Clock
            </router-link>
        </li>
        <li>
            <router-link to="/index/content/todo" @mouseover="handleMouseOver(2)" @mouseout="handleMouseOut"
                @click="handleClick(2)">
                Todo
            </router-link>
        </li>
        <li>
            <router-link to="/index/content/search" @mouseover="handleMouseOver(3)" @mouseout="handleMouseOut"
                @click="handleClick(3)">
                Search
            </router-link>
        </li>
        <div class="slide1" :style="{ left: slide1Left + 'px', width: slide1Width + 'px' }"></div>
        <div class="slide2" :style="{ left: slide2Left + 'px', width: slide2Width + 'px', opacity: slide2Opacity }">
        </div>

    </ul>
</template>

<script setup>
import { onBeforeUnmount, inject, onMounted } from 'vue';
// 定义滑动条的位置和宽度
const slide1Left = inject('slide1Left');
const slide1Width = inject('slide1Width');
const slide2Left = inject('slide2Left');
const slide2Width = inject('slide2Width');
const slide2Opacity = inject('slide2Opacity');

// 定义当前选中的索引
const activeIndex = inject('activeIndex');

// 处理点击事件，更新 `slide1` 的位置和宽度
const handleClick = (index) => {
    activeIndex.value = index;
    updateSlidePosition1();
};

// 处理鼠标悬停事件，更新 `slide2` 的位置和宽度
const handleMouseOver = (index) => {
    activeIndex.value = index;
    slide2Opacity.value = 1;
    updateSlidePosition2();
};

// 处理鼠标移出事件，隐藏 `slide2`
const handleMouseOut = () => {
    slide2Opacity.value = 0;
};

// 更新滑动条的位置和宽度
const updateSlidePosition1 = () => {
    const navItems = document.querySelectorAll("#nav li");
    const nav = document.getElementById("nav")
    const navPosition = nav.getBoundingClientRect();
    const activeItem = navItems[activeIndex.value];
    const position = activeItem.getBoundingClientRect();

    slide1Left.value = position.left - navPosition.left;
    slide1Width.value = position.width;
};

const updateSlidePosition2 = () => {
    const navItems = document.querySelectorAll("#nav li");
    const nav = document.getElementById("nav")
    const navPosition = nav.getBoundingClientRect();
    const activeItem = navItems[activeIndex.value];
    const position = activeItem.getBoundingClientRect();

    slide2Left.value = position.left - navPosition.left;
    slide2Width.value = position.width;
};

onMounted(() => {
    // 初始时更新滑动条的位置和宽度
    updateSlidePosition1();
});

onBeforeUnmount(() => {
    // 清理事件处理
    slide2Opacity.value = 0;
});

</script>