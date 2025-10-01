import db from "../db/robot.db.js";

export const insertRobot = (x, y, facing, command) => {
	return db
		.prepare(
			"INSERT INTO robot_history (x, y, facing, command) VALUES (?, ?, ?, ?)"
		)
		.run(x, y, facing, command);
};

export const getLatestRobot = () => {
	return db
		.prepare("SELECT * FROM robot_history ORDER BY id DESC LIMIT 1")
		.get();
};

export const getHistory = () => {
	return db.prepare("SELECT * FROM robot_history ORDER BY id ASC").all();
};
