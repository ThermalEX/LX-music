<template>
    <div class="aboutBox">
        <div class="card">
            <div class="imgBx" ref="movableBox">
                <img src="@/assets/picture/T.jpg">
            </div>
            <div class="content">
                <div class="details">
                    <h2>ThermalEX<br><span>A student🫠</span></h2>
                    <div class="data">
                        <h3>4<br><span>website</span></h3>
                        <h3>ThermalEX<br><span>GitHub</span></h3>
                        <h3>Myself😅<br><span>Following</span></h3>
                    </div>
                    <div class="actionBtn">
                        <button @click="goGithub">Follow</button>
                        <button @click="copyText">Copy link</button>
                        <div v-if="showPopup" class="popup">
                            主页链接复制成功！
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="info">
            <h2>Yo bro, I'm ThermalEX🥳</h2>
            <h2>Let's enjoy the music!</h2>
            <br>
            <p>vsCode: 1.96.0 (user setup)</p>
            <p>提交: 138f619c86f1199955d53b4166bef66ef252935c</p>
            <p>Electron: 32.2.6</p>
            <p>ElectronBuildId: 10629634</p>
            <p>Chromium: 128.0.6613.186</p>
            <p>Node.js: 20.18.1</p>
            <p>V8: 12.8.374.38-electron.0</p>
            <p>OS: Windows_NT x64 10.0.26100</p>
            <br>
            <p>Perhaps there are some surprises hidden inside?🤫</p>
            <h2 v-if="easterEggTriggered">彩蛋已触发！🎉</h2>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';  // 引入 useRouter
const store = useStore(); // 使用 vuex store
const router = useRouter();  // 获取 router 实例
// 彩蛋触发状态
const easterEggTriggered = ref(false);
const switchTheme = inject('switchTheme');

// Konami Code 的按键序列
const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'a', 'b', 'a', 'b'
];

let inputSequence = [];
const movableBox = ref(null);
// 监听键盘事件
const handleKeyDown = (event) => {
    const box = movableBox.value;

    if (!box) return; // 防止未加载时出错

    // 根据按键执行不同的动画
    switch (event.key) {
        case 'ArrowDown':
            box.classList.add('move-down');
            setTimeout(() => box.classList.add('move-back'), 50); // 加上弹回效果
            setTimeout(() => {
                box.classList.remove('move-down', 'move-back');
            }, 100); // 移除动画类
            break;
        case 'ArrowUp':
            box.classList.add('move-up');
            setTimeout(() => box.classList.add('move-back'), 50);
            setTimeout(() => {
                box.classList.remove('move-up', 'move-back');
            }, 100);
            break;
        case 'ArrowLeft':
            box.classList.add('move-left');
            setTimeout(() => box.classList.add('move-back'), 50);
            setTimeout(() => {
                box.classList.remove('move-left', 'move-back');
            }, 100);
            break;
        case 'ArrowRight':
            box.classList.add('move-right');
            setTimeout(() => box.classList.add('move-back'), 50);
            setTimeout(() => {
                box.classList.remove('move-right', 'move-back');
            }, 100);
            break;
        case 'a':
            box.classList.add('shrink');
            setTimeout(() => box.classList.add('grow-back'), 50);
            setTimeout(() => {
                box.classList.remove('shrink', 'grow-back');
            }, 100);
            break;
        case 'b':
            box.classList.add('enlarge');
            setTimeout(() => box.classList.add('shrink-back'), 50);
            setTimeout(() => {
                box.classList.remove('enlarge', 'shrink-back');
            }, 100);
            break;
    }
    inputSequence.push(event.key);
    // 保持序列长度与目标 Konami Code 长度一致
    if (inputSequence.length > konamiCode.length) {
        inputSequence.shift();
    }

    // 判断输入的按键序列是否与 Konami Code 匹配
    if (inputSequence.join('') === konamiCode.join('')) {
        easterEggTriggered.value = true;
        const isDarkMode = store.state.isDarkMode;

        if (!isDarkMode) {
            switchTheme()
        }
        router.push('/cleartime'); // 跳转到 /cleartime 路由
        store.dispatch('changeBackgroundVideo', 6);
        setTimeout(() => {
            const playerStatus = store.state.playerStatus; // 从 Vuex 获取 playerStatus
            const status = playerStatus[0];
            const element = document.querySelector('.clockBox');
            element.classList.add('egg')
            if (status === "playing") {
                const togglePlay = () => { store.dispatch('togglePlay'); }  // 切换播放状态
                togglePlay()
                setTimeout(() => {
                    window.location.href = 'lxmusic://music/searchPlay?data={"name":"Renegade"}';
                }, 3200); // 设置与动画时长一致的延迟
            }
        }, 5); // 设置与动画时长一致的延迟
    }
};

const goGithub = () => {
    window.open('https://github.com/ThermalEX', '_blank');
}

const showPopup = ref(false);
const textToCopy = "https://github.com/ThermalEX";
const copyText = async () => {
    try {
        // 复制文本到剪贴板
        await navigator.clipboard.writeText(textToCopy);

        // 显示弹窗提示
        showPopup.value = true;

        // 3秒后隐藏弹窗
        setTimeout(() => {
            showPopup.value = false;
        }, 2500);
    } catch (err) {
        console.error("复制失败:", err);
    }
};

// 挂载时添加事件监听
onMounted(() => {
    window.addEventListener('keydown', handleKeyDown);
});

// 卸载时移除事件监听
onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style lang="scss" scoped>
.aboutBox {
    position: absolute;
    top: 11%;
    left: 20.5%;
    width: 79%;
    height: 78%;
    box-shadow: var(--slide2-shadow) 0px 0px 10px 2px;
    border-radius: 15px;
    overflow: hidden;
    color: var(--text-color);
}

.info {
    position: absolute;
    top: 50%;
    right: 10%;
    transform: translateY(-50%);
    display: flex;
    /* 使用 flexbox 布局 */
    flex-direction: column;
    /* 垂直排列子元素 */
    justify-content: center;
    /* 垂直方向上居中对齐 */
    align-items: center;
    /* 水平方向上居中对齐 */
}

.card {
    position: absolute;
    top: 50%;
    left: 10%;
    transform: translateY(-50%);
    width: 400px;
    height: 190px;
    /* height: 450px; */
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 35px 80px rgba(0, 0, 0, 0.15);
    transition: 0.5s;
}

.card:hover {
    height: 450px;
}

.imgBx {
    position: absolute;
    left: 125px;
    top: -50px;
    width: 150px;
    height: 150px;
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.35);
    overflow: hidden;
    transition: 0.5s;
    border: 5px solid wheat;
    box-sizing: border-box;
}

.card:hover .imgBx {
    left: 75px;;
    width: 250px;
    height: 250px;
}

.card:hover .content .details{
    top: 60px;
}

.imgBx img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.card .content {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    overflow: hidden;
}

.card .content .details {
    position: absolute;
    top: -60px;
    padding: 40px;
    text-align: center;
    width: 100%;
    transition: 0.5s;
    transform: translateY(150px);
}

.content .details {
    transform: translateY(0px);
}

.card .content .details h2 {
    font-size: 1.25em;
    font-weight: 600;
    color: #555;
    line-height: 1.2em;
}

.card .content .details h2 span {
    font-size: 0.75em;
    font-weight: 500;
    opacity: 0.5;
}

.card .content .details .data {
    display: flex;
    justify-content: space-between;
    margin: 20px 30px;
}

.card .content .details .data h3 {
    font-size: 1em;
    color: #555;
    line-height: 1.2em;
    font-weight: 600;
}

.card .content .details .data h3 span {
    font-size: 0.85em;
    font-weight: 400;
    opacity: 0.5;
}

.card .content .details .actionBtn {
    display: flex;
    justify-content: space-between;
}

.card .content .details .actionBtn button {
    padding: 10px 30px;
    border-radius: 5px;
    border: none;
    outline: none;
    font-size: 1em;
    font-weight: 500;
    background: #00b1fd;
    color: #fff;
    cursor: pointer;
}

.actionBtn button:first-child{
    margin-left: 50px;
}

.card .content .details .actionBtn button:nth-child(2){
    margin-right: 50px;
    border: 1px solid #999;
    color: #999;
    background: #fff;
}

.popup {
    position: fixed;
    bottom: 100px;
    left: 140px;
    width: 140px;
    background-color: #4CAF50;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    font-size: 16px;
    animation: popupAnimation 0.3s ease-in-out, fadeOut 1s 1.3s forwards;
}

@keyframes popupAnimation {
    0% {
        opacity: 0;
    }

    100% {
        opacity: 1;
    }
}

@keyframes fadeOut {
    0% {
        opacity: 1;
    }

    100% {
        opacity: 0;
    }
}

.movable-box {
    width: 100px;
    height: 100px;
    background-color: #3498db;
    position: absolute;
    top: 50%;
    left: 50%;
    transition: all 0.1s ease;
}

/* 移动动画 */
.move-down {
    animation: moveDown 0.05s forwards;
}

.move-up {
    animation: moveUp 0.05s forwards;
}

.move-left {
    animation: moveLeft 0.05s forwards;
}

.move-right {
    animation: moveRight 0.05s forwards;
}

/* 弹回动画 */
.move-back {
    animation: moveBack 0.05s forwards;
}

/* 缩小和放大动画 */
.shrink {
    transform: translateX(0);
    animation: shrink 0.05s forwards;
}

.enlarge {
    transform: translateX(0);
    animation: enlarge 0.05s forwards;
}

/* 定义所有动画 */
@keyframes moveDown {
    0% {
        top: -50px;
    }

    100% {
        top: -30px;
    }
}

@keyframes moveUp {
    0% {
        top: -50px;
    }

    100% {
        top: -70px;
    }
}

@keyframes moveLeft {
    0% {
        left: 125px;
    }

    100% {
        left: 105px;
    }
}

@keyframes moveRight {
    0% {
        left: 125px;
    }

    100% {
        left: 145px;
    }
}

@keyframes shrink {
    0% {
        transform: translate(-50%, -50%);
        transform: scale(1);
    }

    100% {
        transform: translate(-50%, -50%);
        transform: scale(0.8);
    }
}

@keyframes enlarge {
    0% {
        transform: translate(-50%, -50%);
        transform: scale(1);
    }

    100% {
        transform: translate(-50%, -50%);
        transform: scale(1.2);
    }
}

@keyframes growBack {
    0% {
        transform: scale(0.8);
    }

    100% {
        transform: scale(1);
    }
}

@keyframes shrinkBack {
    0% {
        transform: scale(1.2);
    }

    100% {
        transform: scale(1);
    }
}
</style>