import { Router } from "express";
import * as controller from "../controllers/login.controller.js";

const router = Router();

router.get("/", controller.showLogin);

export default router;