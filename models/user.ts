const pool = require('../config/db');
// 示例：查询用户
async function getUserCustomerList(req) {
  try {
    const { id, search, pageSize, pageNum } = req.query;
    const queryParams: any[] = [];
    const whereConditions: string[] = [];
    if (id) {
      whereConditions.push(`id = ?`);
      queryParams.push(id);
    }
    if (search && typeof search === 'string') {
      whereConditions.push(`xm LIKE ?`);
      queryParams.push(`%${search}%`);
    }
    const whereClause = whereConditions.length
      ? `WHERE ${whereConditions.join(' AND ')}`
      : '';

    // 1. 查询分页数据
    const offset = (pageNum - 1) * pageSize;
    const dataSql = `SELECT * FROM \`uf_kehugenjin\` ${whereClause} ORDER BY id DESC LIMIT ?, ?`;
    const dataParams = [...queryParams, offset, pageSize];
    const [dataRows] = await pool.execute(dataSql, dataParams);

    // 2. 查询总条数
    const countSql = `SELECT COUNT(*) as total FROM \`uf_kehugenjin\` ${whereClause}`;
    const [countRows] = await pool.execute(countSql, queryParams);
    const total = countRows[0]?.total || 0;

    // 返回数据和总条数
    return {
      data: dataRows,
      total
    };
  } catch (err) {
    throw err;
  }
}
async function addCustomerList(req) {
  try {
    console.log(req.body);
    const { customerName, company, remark, applyTime } = req.body;
    const sql = `INSERT INTO \`uf_kehugenjin\` (xm, khgsmc, bfnr, sqsj) VALUES (?, ?, ?, ?)`;
    await pool.execute(sql, [customerName, company, remark, applyTime]);
    return true;
  } finally {
  }
}
async function deleteCustomerList(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`uf_kehugenjin\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
async function editCustomerList(req) {
  try {
    const { id, customerName, company, remark, applyTime } = req.body;
    const sql = `UPDATE \`uf_kehugenjin\` 
             SET xm = ?, khgsmc = ?, bfnr = ?, sqsj = ? 
             WHERE id = ?`;
    await pool.execute(sql, [customerName, company, remark, applyTime, id]);
    return true;
  } finally {
  }
}
async function detailsFollow(req) {
  // 假设这是在一个 async 函数中
  try {
    // 1. 从请求的查询参数中获取 id
    // 使用解构赋值，并提供一个默认值以防参数不存在
    const { id } = req.query;
    // 3. 构建 SQL 查询语句
    // 使用参数化查询（? 占位符）来防止 SQL 注入攻击
     const sql = `
      SELECT * FROM \`uf_kehugenjin_dt1\`
      WHERE \`mainid\` = ?
    `;

    // 4. 执行查询
    // pool.execute() 会返回一个包含结果和字段信息的数组
    // 使用 [rows] 来直接获取结果数组
    const [rows] = await pool.execute(sql, [id]);
    return {
      success: true,
      code: 0,
      data: rows ||[] // 无数据时返回空数组，避免前端处理null
    }
  } catch (err) {
    return{
      success: false,
      message: '服务器内部错误，无法获取跟进记录。'
    }
  }
}
// 示例：信息主表
async function getFormCustomerList(req) {
  try {
    const { id, search, pageSize, pageNum } = req.query;
    const queryParams: any[] = [];
    const whereConditions: string[] = [];
    if (id) {
      whereConditions.push(`id = ?`);
      queryParams.push(id);
    }
    if (search && typeof search === 'string') {
      whereConditions.push(`xm LIKE ?`);
      queryParams.push(`%${search}%`);
    }
    const whereClause = whereConditions.length
      ? `WHERE ${whereConditions.join(' AND ')}`
      : '';

    // 1. 查询分页数据
    const offset = (pageNum - 1) * pageSize;
    const dataSql = `SELECT * FROM \`dbo_formtable_main_526\` ${whereClause} ORDER BY id DESC LIMIT ?, ?`;
    const dataParams = [...queryParams, offset, pageSize];
    const [dataRows] = await pool.execute(dataSql, dataParams);

    // 2. 查询总条数
    const countSql = `SELECT COUNT(*) as total FROM \`dbo_formtable_main_526\` ${whereClause}`;
    const [countRows] = await pool.execute(countSql, queryParams);
    const total = countRows[0]?.total || 0;

    // 返回数据和总条数
    return {
      data: dataRows,
      total
    };
  } catch (err) {
    throw err;
  }
}
async function addFormCustomerList(req) {
  try {
    console.log(req.body);
    const { customerName, phone, company, area, deptment, work, jtcy, remark, applyTime } = req.body;
    const sql = `INSERT INTO \`dbo_formtable_main_526\` (xm, lxfs, khgsmc, dq, khszbm, gw, jtcy, xzz, sqsj) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(sql, [customerName, phone, company, area, deptment, work, jtcy, remark, applyTime]);
    return true;
  } finally {
  }
}
async function deleteFormCustomerList(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`dbo_formtable_main_526\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
async function editFormCustomerList(req) {
  try {
    const { id, customerName, phone, company, area, deptment, work, jtcy, remark, applyTime } = req.body;
    const sql = `UPDATE \`dbo_formtable_main_526\` 
             SET xm = ?, lxfs = ?, khgsmc = ?, dq = ?, khszbm = ?, gw = ?, jtcy = ?, xzz = ?, sqsj = ? 
             WHERE id = ?`;
    await pool.execute(sql, [customerName, phone, company, area, deptment, work, jtcy, remark, applyTime, id]);
    return true;
  } finally {
  }
}
//潜在项目列表增删改查
async function getUserProgramList(req) {
  try {
    const { id, search, pageSize, pageNum } = req.query;
    // 确保分页参数为数字（默认第一页，每页10条）
    const num = Number(pageNum) || 1;
    const size = Number(pageSize) || 10;
    const offset = (num - 1) * size;

    const queryParams: any[] = [];
    const whereConditions: string[] = [];

    if (id) {
      whereConditions.push(`id = ?`);
      queryParams.push(id);
    }
    if (search && typeof search === 'string') {
      whereConditions.push(`xmmc LIKE ?`);
      queryParams.push(`%${search}%`);
    }
    const whereClause = whereConditions.length
      ? `WHERE ${whereConditions.join(' AND ')}`
      : '';

    // 1. 修正总条数统计：按 xmmc 分组计数（与子查询逻辑一致）
    const countSql = `
      SELECT COUNT(DISTINCT xmmc) as total  -- 关键修正：用xmmc而非gsmc
      FROM \`uf_qianzaixiangmu\` 
      ${whereClause}
    `;
    const [countRows] = await pool.execute(countSql, queryParams);
    const total = countRows[0]?.total || 0;

    // 2. 分页查询（子查询按xmh分组，逻辑不变）
    const subQuery = `
      SELECT MIN(id) as keep_id 
      FROM \`uf_qianzaixiangmu\` 
      ${whereClause}
      GROUP BY xmmc  -- 与总条数统计的分组字段一致
      ORDER BY keep_id DESC 
      LIMIT ?, ?  -- 基于修正后的offset和size
    `;

    const dataSql = `
      SELECT t.* 
      FROM \`uf_qianzaixiangmu\` t
      INNER JOIN (${subQuery}) sub 
        ON t.id = sub.keep_id
      ORDER BY t.id DESC 
    `;

    const dataParams = [...queryParams, offset, size]; // 分页参数用修正后的num和size
    const [dataRows] = await pool.execute(dataSql, dataParams);

    return {
      data: dataRows,
      total
    };
  } catch (err) {
    throw err;
  }
}
async function addProgramList(req) {
  try {
    console.log(req.body);
    const { projectName, projectArea, messageSource, projectProcess, agvType, billNo, company, applyTime, solutionManager } = req.body;
    const sql = `INSERT INTO \`uf_qianzaixiangmu\` (xmmc, xmssd, xxly, xmjd, agvlx, djh, gsmc, sqsj, fajl) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(sql, [projectName, projectArea, messageSource, projectProcess, agvType, billNo, company, applyTime, solutionManager]);
    return true;
  } finally {
  }
}
async function deleteProgramList(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`uf_qianzaixiangmu\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
async function editProgramList(req) {
  try {
    const { id, projectName, projectArea, messageSource, projectProcess, agvType, billNo, company, applyTime, solutionManager } = req.body;
    const sql = `UPDATE \`uf_qianzaixiangmu\` 
             SET xmmc = ?, xmssd = ?, xxly = ?, xmjd = ?, agvlx = ?, djh = ?, gsmc = ?, sqsj = ?, fajl = ? 
             WHERE id = ?`;
    await pool.execute(sql, [projectName, projectArea, messageSource, projectProcess, agvType, billNo, company, applyTime, solutionManager, id]);
    return true;
  } finally {
  }
}
async function detailsProjectFollow(req) {
  // 假设这是在一个 async 函数中
  try {
    // 1. 从请求的查询参数中获取 id
    // 使用解构赋值，并提供一个默认值以防参数不存在
    const { id } = req.query;
    // 3. 构建 SQL 查询语句
    // 使用参数化查询（? 占位符）来防止 SQL 注入攻击
     const sql = `
      SELECT * FROM \`uf_qianzaixiangmu_dt1\`
      WHERE \`mainid\` = ?
    `;

    // 4. 执行查询
    // pool.execute() 会返回一个包含结果和字段信息的数组
    // 使用 [rows] 来直接获取结果数组
    const [rows] = await pool.execute(sql, [id]);
    return {
      success: true,
      code: 0,
      data: rows ||[] // 无数据时返回空数组，避免前端处理null
    }
  } catch (err) {
    return{
      success: false,
      message: '服务器内部错误，无法获取跟进记录。'
    }
  }
}
// 项目列表增删改查
async function getUserProjectList(req) {
  try {
    const { id, search, pageSize, pageNum } = req.query;
    const queryParams: any[] = [];
    const whereConditions: string[] = [];
    if (id) {
      whereConditions.push(`id = ?`);
      queryParams.push(id);
    }
    if (search && typeof search === 'string') {
      whereConditions.push(`xmmc LIKE ?`);
      queryParams.push(`%${search}%`);
    }
    const whereClause = whereConditions.length
      ? `WHERE ${whereConditions.join(' AND ')}`
      : '';

    // 1. 查询分页数据
    const offset = (pageNum - 1) * pageSize;
    const dataSql = `SELECT * FROM \`project_detail\` ${whereClause} ORDER BY id DESC LIMIT ?, ?`;
    const dataParams = [...queryParams, offset, pageSize];
    const [dataRows] = await pool.execute(dataSql, dataParams);

    // 2. 查询总条数
    const countSql = `SELECT COUNT(*) as total FROM \`project_detail\` ${whereClause}`;
    const [countRows] = await pool.execute(countSql, queryParams);
    const total = countRows[0]?.total || 0;

    // 返回数据和总条数
    return {
      data: dataRows,
      total
    };
  } catch (err) {
    throw err;
  }
}
async function addProjectList(req) {
  try {
    console.log(req.body);
    const { projectName, company, projectProcess, remark, projectArea, yjcjyf, reportData, agvType, applyTime } = req.body;
    const sql = `INSERT INTO \`project_detail\` (xmmc, gsmc, xmjd, combined_contents, xmssd, yjcjyf, latest_report_date, agvlx, sqsj) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(sql, [projectName, company, projectProcess, remark, projectArea, yjcjyf, reportData, agvType, applyTime]);
    return true;
  } finally {
  }
}
async function deleteProjectList(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`project_detail\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
async function editProjectList(req) {
  try {
    const { id, projectName, company, projectProcess, remark, projectArea, yjcjyf, reportData, agvType, applyTime } = req.body;
    const sql = `UPDATE \`project_detail\` 
             SET xmmc = ?, gsmc = ?, xmjd = ?, combined_contents = ?, xmssd = ?, yjcjyf = ?, latest_report_date = ?, agvlx = ?, sqsj = ? 
             WHERE id = ?`;
    await pool.execute(sql, [projectName, company, projectProcess, remark, projectArea, yjcjyf, reportData, agvType, applyTime, id]);
    return true;
  } finally {
  }
}
// 登录接口
export const findByUsername = async (username: string) => {
  try {
    // 查询 users 表中 username 匹配的记录
    const [rows] = await pool.execute(
      'SELECT id, username, password, role, nickName FROM `users` WHERE username = ? LIMIT 1',
      [username] // 参数化查询，防 SQL 注入
    );
    // rows 是数组，取第一条记录（若存在）
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } finally {
  }
};
// follow 客户接口
async function addFollowUp(req, res) {
  try {
    const { customer_id, follow_time, follow_content } = req.body;
    // 插入跟进记录
    const sql = `
      INSERT INTO \`customer_follow_up\` 
        (customer_id, follow_time, follow_content) 
      VALUES (?, ?, ?)
    `;
    await pool.execute(sql, [customer_id, follow_time, follow_content]);
    return true;
  } catch (err) {
    console.error('新增跟进记录失败：', err);
    return res.status(500).json({
      success: false,
      message: '服务器错误，添加失败'
    });
  }
}
async function getFollowUpsByCustomer(req, res) {
  try {
    const { customer_id } = req.query;

    // 查询该客户的所有跟进记录（按跟进时间倒序）
    const sql = `
      SELECT * FROM \`customer_follow_up\`
      WHERE customer_id = ?
      ORDER BY follow_time DESC
    `;
    const [rows] = await pool.execute(sql, [customer_id]);
    return {
      data: rows,
    };
  } catch (err) {
    console.error('查询跟进记录失败：', err);
    return res.status(500).json({
      success: false,
      message: '服务器错误，查询失败'
    });
  }
}
async function deleteFollowUp(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`customer_follow_up\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
// 用户管理增删改查重置密码等操作
async function getUsersList(req) {
  try {
    const { search, pageSize, pageNum } = req.query;
    const queryParams: any[] = [];
    const whereConditions: string[] = [];

    // 搜索条件：支持按 username 或 nickName 模糊查询（可根据需求调整）
    if (search && typeof search === 'string') {
      // 例如：同时匹配用户名或昵称（包含搜索关键词）
      whereConditions.push(`(username LIKE ? OR nickName LIKE ?)`);
      queryParams.push(`%${search}%`, `%${search}%`); // 两个占位符对应两个参数
    }

    const whereClause = whereConditions.length
      ? `WHERE ${whereConditions.join(' AND ')}`
      : '';

    // 1. 查询分页数据（从 users 表查询）
    const offset = (Number(pageNum) - 1) * Number(pageSize); // 确保转换为数字
    const dataSql = `SELECT * FROM \`users\` ${whereClause} ORDER BY id DESC LIMIT ?, ?`;
    const dataParams = [...queryParams, offset, pageSize];
    const [dataRows] = await pool.execute(dataSql, dataParams);

    // 2. 查询总条数（与分页条件一致）
    const countSql = `SELECT COUNT(*) as total FROM \`users\` ${whereClause}`;
    const [countRows] = await pool.execute(countSql, queryParams);
    const total = countRows[0]?.total || 0;

    // 返回分页数据和总条数
    return {
      data: dataRows,
      total
    };
  } catch (err) {
    throw err;
  }
}
async function addUser(req) {
  try {
    console.log(req.body);
    // 解构请求体参数（提取必填和可选字段）
    const { username, userId, nickName, password, role } = req.body;
    // 校验必填字段
    if (!username || !userId || !nickName) {
      throw new Error('username（用户名）、userId（用户唯一标识）、nickName（昵称）为必填项');
    }
    const checkSql = `SELECT id FROM \`users\` WHERE username = ?`;
    const [existingUsers] = await pool.execute(checkSql, [username]);
    if (existingUsers.length > 0) {
      return {
        code: 400,
        success: false,
        message: '用户名已存在，请选择其他用户名'
      };
    }
    // 若未传password，使用默认值123456
    const userPassword = password || '123456';

    // 构建插入SQL（字段对应users表结构）
    const sql = `
      INSERT INTO \`users\` 
        (username, password, userId, role, nickName) 
      VALUES (?, ?, ?, ?, ?)
    `;
    // 执行插入（参数顺序与SQL字段对应）
    await pool.execute(sql, [username, userPassword, userId, role, nickName]);
    return {
      code: 0,
      success: true,
      message: '用户添加成功'
    };
  } catch (err) {
    console.log(err); // 抛给上层处理（如统一错误拦截中间件）
  } finally {
    // 可选：释放资源等操作
  }
}
async function deleteUserList(req) {
  try {
    const { id } = req.body; // 从请求参数中获取要删除的记录id
    if (!id) {
      throw new Error('请传入要删除的记录id');
    }
    const sql = `DELETE FROM \`users\` WHERE id = ?`;
    await pool.execute(sql, [id]);
    return {
      code: 0,
      success: true,
      message: '删除记录成功'
    };
  } catch (err) {
    throw err;
  }
}
async function resetPassWord(req) {
  try {
    // 从请求参数中获取用户id（假设从路径参数获取，如 /reset-password/:id）
    const { id } = req.body;
    // 也可从请求体获取，根据实际接口设计调整：const { id } = req.body;

    // 校验id是否存在
    if (!id) {
      return {
        code: 0,
        success: false,
        message: '用户id为必填项'
      };
    }

    // 先检查该id对应的用户是否存在
    const checkSql = `SELECT id FROM \`users\` WHERE id = ?`;
    const [existingUsers] = await pool.execute(checkSql, [id]);
    if (existingUsers.length === 0) {
      return {
        code: 404,
        success: false,
        message: '未找到该用户，无法重置密码'
      };
    }

    // 执行密码重置（将password更新为123456）
    const resetSql = `
    UPDATE \`users\` 
    SET password = '123456' 
    WHERE id = ?
  `;
    await pool.execute(resetSql, [id]);
    return {
      code: 0,
      success: true,
      message: '密码已成功重置为123456'
    };
  } catch (err) {
    console.log('重置密码失败：', err);
    return {
      code: 500,
      success: false,
      message: '服务器错误，重置密码失败'
    };
  }
}
async function changePassWord(req) {
  try {
    // 从请求体获取用户id和新密码
    const { id, password: newPassword } = req.body;

    // 校验必填参数
    if (!id) {
      return {
        code: 400, // 建议用400表示参数错误（更规范）
        success: false,
        message: '用户id为必填项'
      };
    }
    if (!newPassword) {
      return {
        code: 400,
        success: false,
        message: '新密码为必填项'
      };
    }

    // （可选）检查密码格式（如长度、复杂度等）
    if (newPassword.length < 5) {
      return {
        code: 400,
        success: false,
        message: '密码长度不能少于5位'
      };
    }

    // 检查用户是否存在（避免对不存在的id执行更新）
    const checkSql = `SELECT id FROM \`users\` WHERE id = ?`;
    const [existingUsers] = await pool.execute(checkSql, [id]);
    if (existingUsers.length === 0) {
      return {
        code: 404,
        success: false,
        message: '未找到该用户，无法修改密码'
      };
    }

    // 执行密码更新（使用传入的newPassword）
    const updateSql = `
    UPDATE \`users\` 
    SET password = ? 
    WHERE id = ?
  `;
    await pool.execute(updateSql, [newPassword, id]); // 参数顺序：新密码、id

    return {
      code: 0,
      success: true,
      message: '密码修改成功'
    };
  } catch (err) {
    console.log('修改密码失败：', err);
    return {
      code: 500,
      success: false,
      message: '服务器错误，修改密码失败'
    };
  }
}

module.exports = {
  //登录
  findByUsername,
  // 客户
  getUserCustomerList,
  addCustomerList,
  editCustomerList,
  deleteCustomerList,
  detailsFollow,
  // 信息
  getFormCustomerList,
  addFormCustomerList,
  editFormCustomerList,
  deleteFormCustomerList,
  // 潜在项目
  getUserProgramList,
  addProgramList,
  editProgramList,
  deleteProgramList,
  detailsProjectFollow,
  // 项目
  getUserProjectList,
  addProjectList,
  editProjectList,
  deleteProjectList,
  // 客户follow
  addFollowUp,
  getFollowUpsByCustomer,
  deleteFollowUp,
  // 用户管理
  getUsersList,
  addUser,
  deleteUserList,
  resetPassWord,
  changePassWord,
};