import { Router } from "express";
import * as controller from "../controllers/register.controller.js";

const router = Router();

router.get("/", controller.showRegister);

export default router;