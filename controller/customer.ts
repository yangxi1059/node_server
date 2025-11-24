import { Request, Response } from 'express'
import { verifyToken } from '../utils/jwt';
import axios from "axios";
const userModel = require('../models/user');
// 增删改查客户列表接口
const getUserIdByToken = (req: Request) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return false
  }
  const token = authHeader
  // 2. 验证令牌
  const payload = verifyToken(token);
  return payload;
}
export const customerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    const user = await userModel.getUserCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || {
        data: [],
        total: 0
      } // 无数据时返回空数组，避免前端处理null
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const addCustomerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '添加客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteCustomerList = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const editCustomerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.editCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '修改客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const detailsFollow = async (req: Request, res: Response) => {
  try {
    const { id } = req.query;
    // 2. 输入验证
    // 检查 id 是否存在且不为空
    if (!id) {
      return res.status(400).json({
        success: false,
        message: '客户ID（id）是必需的查询参数。'
      });
    }
    // 直接调用无参方法获取全量客户列表（无需userId）
    const data = await userModel.detailsFollow(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send(data);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
//增删改查潜在项目列表
export const programList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    const user = await userModel.getUserProgramList(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || {
        data: [],
        total: 0
      } // 无数据时返回空数组，避免前端处理null
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客项目列表数据时发生错误'
    });
  }
};
export const addProgramList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addProgramList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '添加客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteProgramList = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteProgramList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const editProgramList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.editProgramList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '修改客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const detailsProjectFollow = async (req: Request, res: Response) => {
  try {
    const { id } = req.query;
    // 2. 输入验证
    // 检查 id 是否存在且不为空
    if (!id) {
      return res.status(400).json({
        success: false,
        message: '客户ID（id）是必需的查询参数。'
      });
    }
    // 直接调用无参方法获取全量客户列表（无需userId）
    const data = await userModel.detailsProjectFollow(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send(data);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
//增删改查项目列表
export const projectList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    const user = await userModel.getUserProjectList(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || {
        data: [],
        total: 0
      } // 无数据时返回空数组，避免前端处理null
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客项目列表数据时发生错误'
    });
  }
};
export const addProjectList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addProjectList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '添加客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteProjectList = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteProjectList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const editProjectList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.editProjectList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '修改客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
// 增删改查信息列表接口
export const formCustomerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    const user = await userModel.getFormCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || {
        data: [],
        total: 0
      } // 无数据时返回空数组，避免前端处理null
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取主表客户列表数据时发生错误'
    });
  }
};
export const addFormCustomerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addFormCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '添加客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteFormCustomerList = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteFormCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const editFormCustomerList = async (req: Request, res: Response) => {
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.editFormCustomerList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '修改客户成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
// 客户跟进接口
export const getFollowUpsByCustomer = async (req: Request, res: Response) => {
  try {
    const { customer_id } = req.query;
    if (!customer_id) {
      return res.status(400).json({
        success: false,
        message: '请传入客户ID（customer_id）'
      });
    }
    const user = await userModel.getFollowUpsByCustomer(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || []
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客项目列表数据时发生错误'
    });
  }
};
export const addFollowUp = async (req: Request, res: Response) => {
  const { customer_id, follow_time } = req.body;
  // 校验必填参数
  if (!customer_id || !follow_time) {
    return res.status(400).json({
      success: false,
      message: '客户ID（customer_id）和跟进时间（follow_time）为必填项'
    });
  }
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addFollowUp(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: 'follow成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteFollowUp = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteFollowUp(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
// 用户增删改查接口
export const getUsersList = async (req: Request, res: Response) => {
  try {
    const user = await userModel.getUsersList(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send({
      success: true,
      code: 0,
      data: user || {
        data: [],
        total: 0
      } // 无数据时返回空数组，避免前端处理null
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客项目列表数据时发生错误'
    });
  }
};
export const addUser = async (req: Request, res: Response) => {
  const { username, userId, nickName, password, role } = req.body;
  // 校验必填参数
  if (!username || !userId || !nickName) {
    return res.status(400).json({
      success: false,
      message: '用户名,昵称为必填项'
    });
  }
  try {
    // 直接调用无参方法获取全量客户列表（无需userId）
    let result = await userModel.addUser(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '获取客户列表时发生错误'
    });
  }
};
export const deleteUserList = async (req: Request, res: Response) => {
  try {
    let result = await userModel.deleteUserList(req);
    // 返回响应（确保无论有无数据都正常返回）
    if (!result) return false
    res.send({
      success: true,
      code: 0,
      message: '删除成功'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const resetPassWord = async (req: Request, res: Response) => {
  try {
    const result = await userModel.resetPassWord(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
export const changePassWord = async (req: Request, res: Response) => {
  try {
    const result = await userModel.changePassWord(req);
    // 返回响应（确保无论有无数据都正常返回）
    res.send(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      message: error.message || '删除时发生错误'
    });
  }
};
// 钉钉消息推送
export const sendDingTalkMessage = async (messageObj) => {
  try {
    // 建议从环境变量获取 Webhook，避免硬编码敏感信息
    const webhook = "https://oapi.dingtalk.com/robot/send?access_token=74d61a1a6f7518042ff47b083985b8a0b251afee5f833bd4662a24c9e329a680";
    const headers = {
      "Content-Type": "application/json;charset=utf-8"
    };
    const data = {
      "msgtype": "text",
      "text": {
        "content": `【工作提醒】${messageObj.message}` // 需包含机器人设置的安全关键词
      },
      "at": {
        "atMobiles": [messageObj.phone],
        "isAtAll": false
      }
    };
    // 发送 POST 请求
    const response = await axios.post(webhook, data, { headers });
    if (response.data.errcode === 0) {
      console.log('钉钉消息推送成功');
    } else {
    }
  } catch (err) {
    // console.error('钉钉消息推送失败：', err);
    // // 使用当前路由的响应对象 res
    // return res.status(500).json({
    //   success: false,
    //   message: '服务器错误，消息推送失败'
    // });
  }
}