import { Router } from "express";
import * as controller from "../controllers/roomsPage.controller.js";

const router = Router();

router.get("/", controller.showRooms);

export default router;