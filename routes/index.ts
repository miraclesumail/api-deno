/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-17 17:08:51
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-04-01 21:59:57
 * @FilePath: /deno1/routes/index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Router } from '@oak/oak';
import { getUserByName, getAllUsers, getUserDetail, postTest } from '../controllers/useController.ts';

const router = new Router();

router.get('/api/detail/:name', getUserByName); // 关联到控制器方法
router.get('/api/users', getAllUsers); // 关联到控制器方法

router.get('/api/user/:id', getUserDetail); // 关联到控制器方法

router.post('/api/post/test', postTest);
export default router;
