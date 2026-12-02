import { Router } from 'express';
import * as controller from '../controllers/users.controller.js';

const router = Router()
router.get('/', controller.showUsers);

export default router;