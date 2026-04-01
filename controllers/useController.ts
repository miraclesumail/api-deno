/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-17 16:52:18
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-04-01 22:19:45
 * @FilePath: /deno1/controllers/useController.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Context } from '@oak/oak';
import { pool } from '../lib/db.ts';

export const getUserDetail = (ctx: Context) => {
  // 获取路径参数
  const id = (ctx as Record<string, any>).params.id;
  // 获取查询参数 (?search=flutter)
  const search = ctx.request.url.searchParams.get('search');

  ctx.response.body = { id, search };
};

export const postTest = async (ctx: Context) => {
  const body = await ctx.request.body.json();
  console.log(body, 'cmm');
  const messages = ['axiba', 'cnm', 'wtf', 'ggsmiam', '该爸妈底'];
  ctx.response.body = {
    message: messages[((Math.random() * 100) | 0) % messages.length],
    number: (Math.random() * 100) | 0,
  };
};

export const getAllUsers = async (ctx: Context) => {
  try {
    const { sort = 'DESC' } = Object.fromEntries(ctx.request.url.searchParams.entries());
    const [users, fields] = await pool.query(`SELECT name, age, job, country FROM person ORDER BY age ${sort}`);
    // console.log(fields);
    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      data: users,
    };
  } catch (err) {
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: '数据库查询出错',
    };
  }
};

export const getUserByName = async (ctx: Context) => {
  const name = (ctx as Record<string, any>).params.name;

  try {
    const [rows] = await pool.query('SELECT * FROM person WHERE name = ?', [name]);
    // 因为查询结果是个数组，我们取第一条数据
    const user = (rows as any[])[0];

    if (!user) {
      ctx.response.status = 404;
      ctx.response.body = { success: false, message: '用户不存在' };
      return;
    }

    ctx.response.body = { success: true, data: user };
  } catch (error) {
    ctx.response.status = 500;
    ctx.response.body = { success: false, error: String(error) };
  }
};
