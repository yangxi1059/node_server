import express from 'express'
import routes from './route'
import https from 'https';
import fs from 'fs';
import path from 'path'
// 中间件
import { applyMiddleware, applyErrorHandlers } from './middleware'
const app = express()
const PORT = Number(process.env.PORT) || 3555


applyMiddleware(app)
app.use('/api',routes)
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};
// 应用错误处理中间件（必须在路由之后）
applyErrorHandlers(app)
const staticDir = path.join(__dirname, 'dist');
app.use(express.static(staticDir));
// 添加未捕获异常处理
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  // 在生产环境中，可能需要通知管理员或重启服务
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});
// 启动服务器
// app.listen(PORT, '0.0.0.0', () => {
//   console.log(`服务器监听所有网络接口: 0.0.0.0:${PORT}`)
//   console.log(`本地访问: http://localhost:${PORT}`)
// })
https.createServer(options, app).listen(PORT, '0.0.0.0', () => {
  console.log(`HTTPS 服务器监听所有网络接口: https://0.0.0.0:${PORT}`);
  console.log(`本地访问: https://localhost:${PORT}`);
});
export default app
