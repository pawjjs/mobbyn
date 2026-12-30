import { Router } from "express";
import * as controller from "../controllers/rooms.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", controller.listRooms);
router.post("/", requireAuth, controller.createRoom);
router.get("/:roomId", controller.getRoom);
router.post("/:roomId/join", requireAuth, controller.joinRoom);
router.post("/:roomId/leave", requireAuth, controller.leaveRoom);

export default router;