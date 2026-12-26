<template>
    <div class="todomian">
        <h1>Todos</h1>
        <p>世界会向那些有目标和远见的人让路</p>
        <form @submit.prevent="addTodo">
            <input v-model="newTodo" type="text" class="input" placeholder="Enter your todo" autocomplete="off" />
            <ul class="todos">
                <li v-for="(todo, index) in todos" :key="index" :class="{ completed: todo.completed }"
                    @click="toggleTodo(index)" @contextmenu.prevent="deleteTodo(index)">
                    {{ todo.text }}
                </li>
            </ul>
        </form>
        <p>Tips: Left click to toggle completed. Right click to delete todo</p>
        <p>提示: 左键点击划掉，右键点击删除</p>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const newTodo = ref('');
const todos = ref([]);

// 获取保存的 todos
onMounted(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos'));
    if (savedTodos) {
        todos.value = savedTodos;
    }
});

// 添加 todo
const addTodo = () => {
    if (newTodo.value.trim()) {
        todos.value.push({
            text: newTodo.value,
            completed: false,
        });
        updateLS();
        newTodo.value = ''; // 清空输入框
    }
};

// 切换完成状态
const toggleTodo = (index) => {
    todos.value[index].completed = !todos.value[index].completed;
    updateLS();
};

// 删除 todo
const deleteTodo = (index) => {
    todos.value.splice(index, 1);
    updateLS();
};

// 更新 localStorage
const updateLS = () => {
    localStorage.setItem('todos', JSON.stringify(todos.value));
};
</script>

<style scoped>
* {
    box-sizing: border-box;
}

.todomian {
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

h1 {
    color: var(--primary-color);
    font-size: 60px;
    text-align: center;
    opacity: 0.8;
    transition: 0.3s;
}

h1:hover {
    scale: 1.2;
    opacity: 1;
}

p {
    color: var(--other-base-color-halfOP);
}

form {
    max-width: 90%;
}

.input {
    color: var(--text-color);
    border-radius: 15px;
    margin: 10px 0;
    border: none;
    font-size: 25px;
    padding: 10px;
    display: block;
    width: 100%;
    background-color: var(--base-background);
    box-shadow: var(--other-base-color-halfOP) 0px 0px 8px;
    transition: 0.3s ease;
}

.input:hover {
    scale: 1.05;
    box-shadow: var(--other-base-color-halfOP) 0px 0px 15px;
}

.input::placeholder {
    color: var(--text-color);
}

.input:focus {
    outline-color: rgb(179, 131, 226);
}

.todos {
    background-color: var(--base-background);
    box-shadow: var(--other-base-color-halfOP) 0px 3px 8px;
    border-radius: 15px;
    padding: 0;
    margin: 0 10px 10px 10px;
    list-style-type: none;
    overflow: hidden;
}

.todos li {
    cursor: pointer;
    font-size: 20px;
    padding: 10px;
    transition: 0.15s ease;
    height: 50px;
    display: flex;
    /* 水平居中 */
    align-items: center;
}

.todos li:hover {
    font-size: 16px;
}

.todos li:not(:first-child) {
    border-top: 2px solid var(--other-base-background);
}

.todos li.completed {
    color: #b6b6b6;
    text-decoration: line-through;
}

small {
    color: #b5b5b5;
    margin-top: 3rem;
    text-align: center;
}
</style>