import cors from 'cors'
import cookieParser from 'cookie-parser'
import express from 'express'
import { errorHandler } from './errorHandler'

function applyMiddleware(app: express.Application) {
  app.use(cors({
    origin: 'http://localhost:3002', // 前端域名
    credentials: true,
    exposedHeaders: ['Authorization'], // 允许前端读取 Authorization 头
  }))
  app.use(cookieParser())
  app.use(express.json())
  
  // 注意：错误处理中间件将在路由之后应用
}

// 应用错误处理中间件
export function applyErrorHandlers(app: express.Application) {
  // 错误处理中间件应该在所有路由之后应用
  app.use(errorHandler)
}

export { applyMiddleware }
