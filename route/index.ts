import { Router } from 'express'
import customerRoutes from './childRoutes/customerRoutes'
import authRoute from './childRoutes/authRoute'

const router = Router()

// 注册所有路由
router.use(customerRoutes)
router.use(authRoute)

export default router
