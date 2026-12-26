import { createStore } from 'vuex';
import { ref, nextTick } from 'vue';

const store = createStore({
    state: {
        messages: [],  // 存储消息
        showTerminal: false,
        playerStatus: {
            status: '',         // 播放状态
            songName: '',       // 歌曲名称
            singer: '',         // 歌手
            albumName: '',      // 专辑名称
            duration: 0,        // 歌曲时长
            progress: 0,        // 当前播放进度
            picUrl: '',         // 专辑封面 URL
            lyricLineText: '',  // 当前句歌词文本
            collect: false,     // 是否收藏过该歌曲
            Dtime: '',
            Ptime: '',
        },
        isDarkMode: false,
        backgroundVideoIndex: 0,
    },
    mutations: {
        ADD_MESSAGE(state, message) {
            state.messages.push(message);  // 添加新消息
        },
        UPDATE_MESSAGE(state, { id, newText }) {
            const message = state.messages.find(message => message.id === id);
            if (message) {
                message.text = newText;  // 更新消息文本
            }
        },
        CLEAN_MESSAGES(state) {
            state.messages = [];
        },
        CHANGE_SHOW_TERMINAL(state, isVisible) {
            state.showTerminal = isVisible;
        },
        SET_PLAYER_STATUS(state, data) {
            state.playerStatus = { ...state.playerStatus, ...data }; // 增量更新播放器状态
        },
        UPDATE_LYRIC(state, lyric) {
            state.lyric = lyric;
        },
        CHANGE_MODE(state) {
            state.isDarkMode = !state.isDarkMode;
        },
        CHANGE_BACKGROUND_VIDEO(state, index) {
            state.backgroundVideoIndex = index;
        },
    },
    actions: {
        cleanMessages({ commit }) {
            commit('CLEAN_MESSAGES');
            commit('ADD_MESSAGE', { id: Date.now(), text: 'Messages cleaned.' });
        },

        addMessage({ commit }, msg = 'undefined') {
            const id = Date.now();  // 使用当前时间戳作为 id
            const newMessage = { id, text: '' };

            commit('ADD_MESSAGE', newMessage);

            const index = ref(0);
            const timer = setInterval(() => {
                const newText = msg.slice(0, index.value);
                index.value++;

                commit('UPDATE_MESSAGE', { id, newText });

                if (index.value > msg.length) {
                    clearInterval(timer);
                }
            }, 15);

            nextTick(() => {
                const outputBox = document.querySelector('.output-box');
                if (outputBox) {
                    outputBox.scrollTop = outputBox.scrollHeight;
                }
            });
        },

        changeShowTerminal({ commit }, isVisible) {
            commit('CHANGE_SHOW_TERMINAL', isVisible);
        },

        // LX Music Scheme URL 调用 actions

        openAndPlaySongList({ commit }, songListId) {
            commit('ADD_MESSAGE', { id: Date.now(), text: `Opening song list with ID: ${songListId}` });
            const data = `{ "source": "wy", "id": "${songListId}", "index": 0 }`
            const url = `lxmusic://songlist/play?data=${data}`;
            console.log(url);

            window.location.href = url;
        },

        searchSong({ commit }, searchQuery) {
            commit('ADD_MESSAGE', { id: Date.now(), text: `Searching for song: ${searchQuery}` });
            const url = `lxmusic://music/search/kw/${searchQuery}`;
            window.location.href = url;
        },

        playSong({ commit }, { songName, songSinger, songId, songTypes }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: `Playing song: ${songName} by ${songSinger}` });
            const data = {
                name: songName,
                singer: songSinger,
                source: 'kw',
                songmid: songId,
                types: songTypes
            };
            const jsonData = JSON.stringify(data);
            const url = `lxmusic://music/play?data=${jsonData}`;
            window.location.href = url;
        },

        searchAndPlaySong({ commit }, { songName, songSinger }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: `Searching and playing song: ${songName} by ${songSinger}` });
            const searchQuery = `${songName}-${songSinger}`;
            const url = `lxmusic://music/searchPlay/${searchQuery}`;
            window.location.href = url;
        },

        nextSong({ commit }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: 'Skipping to next song.' });
            const url = 'lxmusic://player/skipNext';
            window.location.href = url;
        },

        previousSong({ commit }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: 'Skipping to previous song.' });
            const url = 'lxmusic://player/skipPrev';
            window.location.href = url;
        },

        togglePlay({ commit }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: 'Toggling play/pause.' });
            const url = 'lxmusic://player/togglePlay';
            window.location.href = url;
        },

        dislikeSong({ commit }) {
            commit('ADD_MESSAGE', { id: Date.now(), text: 'Toggling to dislike.😇' });
            const url = 'lxmusic://player/dislike';
            window.location.href = url;
        },

        collectSong({ commit }, { songName, collect }) {
            if (!songName) {
                commit('ADD_MESSAGE', { id: Date.now(), text: 'No song to collect!' });
                return;
            }
            commit('ADD_MESSAGE', { id: Date.now(), text: collect ? `Uncollecting: ${songName}` : `Collecting: ${songName}` });
            const url = collect ? 'lxmusic://player/uncollect' : 'lxmusic://player/collect';
            window.location.href = url;
        },

        async updatePlayerStatus({ commit }, data) {
            commit('SET_PLAYER_STATUS', data);
        },

        seekToProgress(Ptime) {
            const data = { 'interval': Ptime }
            const jsonData = encodeURIComponent(JSON.stringify(data));
            console.log(Ptime)
            const url = `lxmusic://music/play?data=%7b%22interval%22%3a%221%3a10%22%7d`;
            console.log(url);
            window.location.href = url;
        },

        changeMode({ commit }) {
            commit('CHANGE_MODE');
        },

        changeBackgroundVideo({ commit }, index) {
            commit('CHANGE_BACKGROUND_VIDEO', index);
        },
        setDarkMode(state, value) {
            state.isDarkMode = value;
        }
    },
    getters: {
        playerStatus: (state) => state.playerStatus,
    },
});

export default store;
