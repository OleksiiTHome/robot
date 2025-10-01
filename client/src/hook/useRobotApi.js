import { useState, useEffect, useCallback } from "react";
import api from "../api/api.js";
import { DIRECTIONS } from "../../../shared/constants/robot.constants.js";

export const useRobotApi = () => {
	const [robot, setRobot] = useState(null);
	const [reportMessage, setReportMessage] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [lastCommand, setLastCommand] = useState(null);

	const doCommand = useCallback(
		async (name, args = []) => {
			setLoading(true);
			setError(null);
			setLastCommand({ name, args });

			try {
				let data = null;

				switch (name) {
					case "fetch": {
						const res = await api.get("/report");
						data = res.data;
						setRobot(data);
						break;
					}
					case "place": {
						const [pos] = args;
						const res = await api.post("/place", pos);
						data = res.data;
						setRobot(data);
						break;
					}
					case "move": {
						if (!robot) return;
						const res = await api.post("/move");
						data = res.data;
						setRobot(data);
						break;
					}
					case "rotate": {
						if (!robot) return;
						const [dir] = args;
						const res = await api.post("/rotate", { direction: dir });
						data = res.data;
						setRobot(data);
						break;
					}
					case "report": {
						if (!robot) return;
						const res = await api.get("/report");
						data = res.data;
						setReportMessage(
							`Output: ${data.x},${data.y},${DIRECTIONS[data.facing]}`
						);
						break;
					}
					default:
						throw new Error(`Unknown command: ${name}`);
				}

				return data;
			} catch (err) {
				console.error("Robot API error:", err);
				setError("Something went wrong. Please try again.");
				return null;
			} finally {
				setLoading(false);
			}
		},
		[robot]
	);

	const retry = () => {
		if (lastCommand) {
			doCommand(lastCommand.name, lastCommand.args);
		}
	};

	// initial load
	useEffect(() => {
		doCommand("fetch");
	}, []);

	return {
		robot,
		reportMessage,
		loading,
		error,
		doCommand,
		retry,
	};
};
