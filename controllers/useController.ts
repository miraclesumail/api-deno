/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-17 16:52:18
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-03-17 17:06:50
 * @FilePath: /deno1/controllers/useController.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Context } from '@oak/oak';

export const getUserDetail = (ctx: Context) => {
  // 获取路径参数
  const id = (ctx as Record<string, any>).params.id;
  // 获取查询参数 (?search=flutter)
  const search = ctx.request.url.searchParams.get('search');

  ctx.response.body = { id, search };
};
