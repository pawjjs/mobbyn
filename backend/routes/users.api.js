import { Router } from 'express';
import * as controller from '../controllers/users.controller.js';

const router = Router();

router.get('/usersDB', controller.getUsers);

router.post('/:id/points', controller.changePoints);

export default router;