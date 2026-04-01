/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-16 21:09:19
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-03-22 18:58:43
 * @FilePath: /deno1/test.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Application } from '@oak/oak';
import router from './routes/index.ts';
import { log, call } from './middlewares/index.ts';
import * as z from '@zod/zod';
import { bgCyan } from '@std/fmt/colors';
import { concat } from '@std/bytes';

function toString() {
  const a = new Uint8Array([96, 97, 98]);
  const b = new Uint8Array([99, 100, 101]);
  const combined = concat([a, b]);
  const decoder = new TextDecoder();
  console.log(decoder.decode(combined), 'after decode');
}

// 获取环境变量
// console.log(Deno.env.toObject());
const app = new Application();
const text = Deno.readTextFileSync('./.env');
toString();
console.log(text, 'this is env test');
const User = z.object({
  name: z.string(),
});
// app.use((ctx: any) => {
//   ctx.response.body = 'Deno 运行成功！';
// });

console.log(User);
app.use(log);
app.use(call);
app.use(router.routes());

console.log(bgCyan('axiba'));
console.log('服务器运行在 http://localhost:8009');
await app.listen({ port: 8009 });
