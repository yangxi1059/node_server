// controllers/auth.ts
import { Request, Response } from 'express';
import { generateToken } from '../utils/jwt';
import { findByUsername } from '../models/user'; // 假设的用户模型

// 登录接口
export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    // 1. 验证账号密码（示例：从数据库查询用户）
    const user = await findByUsername(username);
    if (!user || user.password !== password) { // 实际需用 bcrypt 加密比对
      return res.status(401).json({
        code: 401,
        success: false,
        message: '账号或密码错误'
      });
    }

    // 2. 生成 JWT（存储用户ID和角色，避免敏感信息）
    const token = generateToken({
      userId: user.id,
      role: user.role // 用于后续权限控制
    });
    // 3. 返回令牌
    res.json({
      code: 0,
      success: true,
      data: { token,...user },
      message: '登录成功'
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      success: false,
      message: error.message
    });
  }
};