import jwt from 'jsonwebtoken';

// 配置（建议从环境变量读取，避免硬编码）
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'; // 密钥（生产环境需复杂且保密）
const JWT_EXPIRES_IN = '30d'; // 过期时间（30天）

/**
 * 生成 JWT 令牌
 * @param payload 存储在令牌中的数据（如用户ID、角色）
 * @returns 令牌字符串
 */
export const generateToken = (payload: object) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * 验证 JWT 令牌
 * @param token 令牌字符串
 * @returns 解析后的 payload（验证失败则抛错）
 */
export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};