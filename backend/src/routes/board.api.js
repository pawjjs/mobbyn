import { Router } from 'express';
import * as controller from '../controllers/board.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/cards', controller.getCards);

router.get('/players', controller.getPlayers);

router.get('/turn', controller.getTurn);

router.get('/info', controller.getInfo);

router.post('/reset', requireAuth, controller.resetGame);

router.post('/attack', requireAuth, controller.attackCard);

router.post('/pass', requireAuth, controller.passAttack);

router.post('/throw', requireAuth, controller.throwCard);

router.post('/defend', requireAuth, controller.defendCard);

router.post('/defense/end', requireAuth, controller.endDefense);

router.post('/defense/surrender', requireAuth, controller.surrenderDefense);

export default router;