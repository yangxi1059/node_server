import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

// 扩展 Request 类型，添加用户信息（TypeScript 用）
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        role: string;
      };
    }
  }
}

/**
 * JWT 校验中间件
 * 从请求头 Authorization 中获取令牌并验证
 */
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        code: 401,
        success: false,
        message: '未提供令牌，请先登录'
      });
    }
    const token = authHeader

    // 2. 验证令牌
    const payload = verifyToken(token) as { userId: number; role: string };

    // 3. 将用户信息挂载到 req 上，供后续接口使用
    req.user = {
      userId: payload.userId,
      role: payload.role
    };

    next(); // 验证通过，继续执行接口逻辑
  } catch (error) {
    // 令牌无效（过期、篡改等）
    return res.status(401).json({
      code: 401,
      success: false,
      message: '令牌无效或已过期，请重新登录'
    });
  }
};