const express = require('express');
const router = express.Router(); // 创建路由实例
import {
  login,
} from '../../controller/auth'
// 登录接口（POST 方法，提交账号密码）
router.post('/login', login);

// 导出路由实例，供主文件挂载
export default router