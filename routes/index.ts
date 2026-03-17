import { Router } from '@oak/oak';
import { getUserDetail } from '../controllers/useController.ts';

const router = new Router();

router.get('/api/user/:id', getUserDetail);// 关联到控制器方法

export default router;
