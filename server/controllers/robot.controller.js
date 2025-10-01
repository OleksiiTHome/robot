import { getLatestRobot, getHistory } from "../models/robotHistoryModel.js";

import { placeRobot, moveRobot, rotateRobot } from "../utils/robot.utils.js";

import { ROTATE_DIRECTIONS } from "../../shared/constants/robot.constants.js";
import { HttpError } from "../errors/httpError.js";

export const placeRobotCtrl = (req, res) => {
	try {
		const { x, y } = req.body;

		const { facing } = placeRobot(x, y);

		res.json({ command: "PLACE", x, y, facing });
	} catch (error) {
		const msg = "Error placing robot:";
		console.error(msg, error);

		res.status(500).json({ error: `${msg} ${error}` });
	}
};

export const moveRobotCtrl = (req, res) => {
	try {
		const robot = getLatestRobot();
		if (!robot) {
			throw new HttpError("No robot placed yet", 400);
		}

		const { newX: x, newY: y, facing } = moveRobot(robot);

		res.json({ status: "MOVE", x, y, facing });
	} catch (error) {
		const msg = "Error moving robot:";
		console.error(msg, error);
		const status = error.statusCode || 500;

		res.status(status).json({ error: `${msg} ${error}` });
	}
};

export const rotateRobotCtrl = (req, res) => {
	try {
		const { direction } = req.body;
		if (
			direction !== ROTATE_DIRECTIONS.LEFT &&
			direction !== ROTATE_DIRECTIONS.RIGHT
		) {
			throw new HttpError("Invalid rotate direction", 400);
		}

		const robot = getLatestRobot();
		if (!robot) {
			throw new HttpError("No robot placed yet", 400);
		}

		const { x, y, facing } = rotateRobot(robot, direction);

		res.json({ status: "ROTATE", x, y, facing });
	} catch (error) {
		const msg = "Error rotating robot:";
		console.error(msg, error);
		const status = error.statusCode || 500;

		res.status(status).json({ error: `${msg} ${error}` });
	}
};

export const historyCtrl = (req, res) => {
	try {
		const moves = getHistory();
		res.json(moves);
	} catch (error) {
		const msg = "Error getting history";
		console.error(msg, error);
		res.status(500).json({ error: `${msg} ${error}` });
	}
};

export const reportRobotCtrl = (req, res) => {
	try {
		let latestRobot = getLatestRobot();
		if (!latestRobot) {
			placeRobot(0, 0);
			latestRobot = getLatestRobot();
		}

		const { x, y, facing } = latestRobot;

		res.json({ status: "REPORT", x, y, facing });
	} catch (error) {
		const msg = "Error getting report:";
		console.error(msg, error);
		const status = error.statusCode || 500;

		res.status(status).json({ error: `${msg} ${error}` });
	}
};
