import { Router } from 'express'
import {
  // 客户
  customerList,
  addCustomerList,
  editCustomerList,
  deleteCustomerList,
  detailsFollow,
  //信息
  formCustomerList,
  addFormCustomerList,
  editFormCustomerList,
  deleteFormCustomerList,
  // 潜在项目
  programList,
  addProgramList,
  editProgramList,
  deleteProgramList,
  detailsProjectFollow,
  //项目
  projectList,
  addProjectList,
  editProjectList,
  deleteProjectList,
  // follow
  getFollowUpsByCustomer,
  addFollowUp,
  deleteFollowUp,
  // 用户管理
  addUser,
  getUsersList,
  deleteUserList,
  resetPassWord,
  changePassWord,
} from '../../controller/customer'
import { authMiddleware } from '../../middleware/auth'; // token检验
const router = Router()
router.get('/projectList', authMiddleware, projectList)
router.post('/addProjectList', authMiddleware,addProjectList)
router.post('/editProjectList', authMiddleware,editProjectList)
router.delete('/deleteProjectList', authMiddleware,deleteProjectList)
// 增删改查信息列表接口
router.get('/formCustomerList', authMiddleware, formCustomerList)
router.post('/addFormCustomerList', authMiddleware,addFormCustomerList)
router.post('/editFormCustomerList', authMiddleware,editFormCustomerList)
router.delete('/deleteFormCustomerList', authMiddleware,deleteFormCustomerList)
// 增删改查客户列表接口
router.get('/customerList', authMiddleware, customerList)
router.get('/detailsFollow', authMiddleware, detailsFollow)
router.post('/addCustomerList', authMiddleware,addCustomerList)
router.post('/editCustomerList', authMiddleware,editCustomerList)
router.delete('/deleteCustomerList', authMiddleware,deleteCustomerList)
// 增删改查潜在项目列表接口
router.get('/programList', authMiddleware, programList)
router.post('/addProgramList', authMiddleware,addProgramList)
router.post('/editProgramList', authMiddleware,editProgramList)
router.delete('/deleteProgramList', authMiddleware,deleteProgramList)
router.get('/detailsProjectFollow', authMiddleware, detailsProjectFollow)
// follow接口
router.get('/getFollowUpsByCustomer', authMiddleware, getFollowUpsByCustomer);
router.post('/addFollowUp', authMiddleware, addFollowUp);
router.delete('/deleteFollowUp', authMiddleware, deleteFollowUp);
// 用户管理
router.get('/getUsersList', authMiddleware, getUsersList);
router.post('/addUser', authMiddleware, addUser);
router.delete('/deleteUserList', authMiddleware, deleteUserList);
router.post('/resetPassWord', authMiddleware, resetPassWord);
router.post('/changePassWord', authMiddleware, changePassWord);
export default router
