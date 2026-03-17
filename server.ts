/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-16 21:09:19
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-03-17 17:12:51
 * @FilePath: /deno1/test.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Application } from '@oak/oak';
import router from './routes/index.ts';

const app = new Application();

// app.use((ctx: any) => {
//   ctx.response.body = 'Deno 运行成功！';
// });

app.use(router.routes());

console.log('服务器运行在 http://localhost:8009');
await app.listen({ port: 8009 });
