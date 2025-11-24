// 导入依赖和环境变量
const mysql = require('mysql2/promise');
require('dotenv').config(); // 加载 .env 中的环境变量

// 从环境变量读取数据库配置（避免硬编码）
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123456',
  database: process.env.DB_NAME || 'ecology',
  connectionLimit: process.env.DB_CONN_LIMIT || 10, // 最大连接数
  waitForConnections: true, // 连接耗尽时等待
  queueLimit: 0, // 等待队列无限制
  charset: 'utf8mb4'
};

// 创建连接池（全局唯一实例）
const pool = mysql.createPool(dbConfig);

// 测试连接是否成功（可选，推荐加）
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('数据库连接池初始化成功！');
    connection.release(); // 释放连接回池
  } catch (err) {
    console.error('数据库连接池初始化失败：', err.message);
    process.exit(1); // 连接失败时退出进程
  }
}

// 初始化时测试连接
testConnection();

// 暴露连接池实例，供其他模块使用
module.exports = pool;