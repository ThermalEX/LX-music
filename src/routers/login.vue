<template>
    <div class="logincontent">
        <div class="wrapper">
            <div class="form-wrapper">
                <!-- 登录表单 -->
                <div class="login-form animate__animated animate__bounceIn" v-if="!isVisible">
                    <div class="tips">
                        <h1>Login in LX MUSIC.😍</h1>
                        <span>&nbsp;&nbsp;No account?</span>
                        <span class="signup-into" @click="change">Create&nbsp;&nbsp;</span>
                    </div>
                    <div class="form-wrapper">
                        <div class="input-wrapper user">
                            <input type="text" class="inputs" v-model="email" placeholder="Enter your email" />
                        </div>
                        <div class="input-wrapper pwd">
                            <input type="password" class="inputs" v-model="password"
                                placeholder="Enter your password" />
                        </div>
                        <div class="input-wrapper veri-code">
                            <input type="text" class="inputs veri-code-input" v-model="verificationCode"
                                placeholder="Enter verification code" />
                            <span class="veri-code-tips">Click To Get</span>
                        </div>
                        <div class="btn-wrapper">
                            <button class="form-btn other-login-btn" @click="change">Create account?</button>
                            <button class="form-btn login-btn" @click="login" :disabled="isLoading">
                                <span v-if="isLoading">Logging in...</span>
                                <span v-else>Login</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 注册表单 -->
                <div class="signup-form animate__animated animate__bounceIn" v-if="isVisible">
                    <div class="tips">
                        <h1>Create new account.🤫</h1>
                        <span>&nbsp;&nbsp;Already A Member?</span>
                        <span class="login-into" @click="change">Log in&nbsp;&nbsp;</span>
                    </div>
                    <div class="form-wrapper">
                        <div class="input-wrapper user">
                            <input type="text" class="inputs" v-model="email" placeholder="Enter your email" />
                        </div>
                        <div class="input-wrapper pwd">
                            <input type="password" class="inputs" v-model="password"
                                placeholder="Enter your password" />
                        </div>
                        <button class="form-btn" @click="register" :disabled="isLoading">
                            <span v-if="isLoading">Creating...</span>
                            <span v-else>Create account</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import 'animate.css'
import '@/assets/css/login.scss'
const router = useRouter(); // 获取路由实例

const isVisible = ref(false); // 切换登录/注册界面
const email = ref(''); // 存储用户邮箱
const password = ref(''); // 存储用户密码
const verificationCode = ref(''); // 存储验证码
const isLoading = ref(false); // 加载状态

const API_URL = 'http://localhost:3000'; // 后端 API 地址

// 切换登录和注册界面
function change() {
    isVisible.value = !isVisible.value;
}

async function login() {
    if (!email.value || !password.value) {
        alert('Please fill in both email and password.');
        return;
    }

    isLoading.value = true; // 请求开始

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email.value,
                password: password.value,
            }),
        });

        const result = await response.json();

        if (result.success) { // 检查返回的 success 字段
            alert(result.message); // 登录成功
            // 执行登录后的操作，如跳转到其他页面
            localStorage.setItem('userLoggedIn', 'true');
            router.push('/index/content/home'); // 使用路由名称跳转
        } else {
            alert(result.message || 'Login failed.\n登录失败'); // 登录失败
        }
    } catch (error) {
        console.error('Login error\n登录出错:', error);
        alert('Error occurred during login\n登录时出错');
    } finally {
        isLoading.value = false; // 请求结束
    }
}



// 注册函数
async function register() {
    if (!email.value || !password.value) {
        alert('Please fill in both email and password.\n请填写电子邮件和密码。');
        return;
    }

    isLoading.value = true; // 请求开始

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email.value,
                password: password.value,
            }),
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message); // 注册成功
            isVisible.value = false; // 切换回登录界面
            email.value = '';
            password.value = ''; // 清空输入框
        } else {
            alert(result.message || 'Registration failed.\n注册失败'); // 注册失败
        }
    } catch (error) {
        console.error('Registration error\n注册出错:', error);
        alert('Error occurred during registration\n注册过程中出错');
    } finally {
        isLoading.value = false; // 请求结束
    }
}
</script>

<style scoped></style>