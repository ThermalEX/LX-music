const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');  // 引入 CORS 库
const app = express();
const port = 3000;

// 使用 CORS 中间件，允许所有来源
app.use(cors());

// 使用 JSON 格式解析请求体
app.use(bodyParser.json());

// 读取用户数据
const getUserData = () => {
    try {
        const data = fs.readFileSync('./src/data/user.json', 'utf-8');
        return data ? JSON.parse(data) : [];  // 如果文件为空，返回空数组
    } catch (err) {
        // 如果读取失败，返回空数组
        return [];
    }
};

// 写入用户数据
const saveUserData = (data) => {
    fs.writeFileSync('./src/data/user.json', JSON.stringify(data, null, 2));
};

// 登录请求
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const users = getUserData();

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.json({ success: true, message: 'Login successful\n登录成功' });
    } else {
        res.json({ success: false, message: 'Invalid credentials\n账号或者密码有误' });
    }
});

// 注册请求
app.post('/register', (req, res) => {
    const { email, password } = req.body;
    const users = getUserData();

    // 判断是否已经注册
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
        res.json({ success: false, message: 'Email already registered\n该邮箱已被注册' });
    } else {
        // 添加新用户
        users.push({ email, password });
        saveUserData(users);
        res.json({ success: true, message: 'Account created successfully\n帐户创建成功' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
