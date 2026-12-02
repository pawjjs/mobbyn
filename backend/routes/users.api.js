import { Router } from 'express';
import * as controller from '../controllers/users.controller.js';

const router = Router();

router.get('/usersDB', controller.getUsers);

export default router;