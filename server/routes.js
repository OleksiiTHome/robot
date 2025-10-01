import { Router } from "express";
import {
	placeRobotCtrl,
	moveRobotCtrl,
	rotateRobotCtrl,
	reportRobotCtrl,
	historyCtrl,
} from "./controllers/robot.controller.js";

const router = Router();

router.post("/place", placeRobotCtrl);
router.post("/move", moveRobotCtrl);
router.post("/rotate", rotateRobotCtrl);
router.get("/report", reportRobotCtrl);
router.get("/history", historyCtrl);

export default router;
