import { insertRobot } from "../models/robotHistoryModel.js";
import {
	DIRECTIONS,
	ROTATE_DIRECTIONS,
	ROWS_COLUMNS_COUNT,
} from "../../shared/constants/robot.constants.js";
import { HttpError } from "../errors/httpError.js";

export const placeRobot = (x, y) => {
	if (x < 0 || x > 4 || y < 0 || y > 4) {
		throw new HttpError("Invalid placement, out of bounds", 400);
	}

	// Always face NORTH on placement
	const facing = DIRECTIONS.NORTH;

	insertRobot(x, y, facing, "PLACE");

	return { x, y, facing };
};

export const moveRobot = (robot) => {
	const { x, y, facing } = robot;
	let newX = x;
	let newY = y;

	if (facing === DIRECTIONS.NORTH && y < ROWS_COLUMNS_COUNT - 1) {
		newY++;
	}
	if (facing === DIRECTIONS.SOUTH && y > 0) {
		newY--;
	}
	if (facing === DIRECTIONS.EAST && x < ROWS_COLUMNS_COUNT - 1) {
		newX++;
	}
	if (facing === DIRECTIONS.WEST && x > 0) {
		newX--;
	}

	// Only do the move if it changes position.
	if (newX !== x || newY !== y) {
		insertRobot(newX, newY, facing, "MOVE");
	}

	return { newX, newY, facing };
};

export const rotateRobot = (robot, direction) => {
	const { x, y, facing } = robot;
	let newFacing = facing;

	if (direction === ROTATE_DIRECTIONS.LEFT) {
		switch (facing) {
			case DIRECTIONS.NORTH:
				newFacing = DIRECTIONS.WEST;
				break;
			case DIRECTIONS.WEST:
				newFacing = DIRECTIONS.SOUTH;
				break;
			case DIRECTIONS.SOUTH:
				newFacing = DIRECTIONS.EAST;
				break;
			case DIRECTIONS.EAST:
				newFacing = DIRECTIONS.NORTH;
				break;
		}
	} else if (direction === ROTATE_DIRECTIONS.RIGHT) {
		switch (facing) {
			case DIRECTIONS.NORTH:
				newFacing = DIRECTIONS.EAST;
				break;
			case DIRECTIONS.EAST:
				newFacing = DIRECTIONS.SOUTH;
				break;
			case DIRECTIONS.SOUTH:
				newFacing = DIRECTIONS.WEST;
				break;
			case DIRECTIONS.WEST:
				newFacing = DIRECTIONS.NORTH;
				break;
		}
	}

	insertRobot(x, y, newFacing, direction);

	return { x, y, facing: newFacing };
};
