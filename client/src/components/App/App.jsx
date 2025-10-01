import { useEffect } from "react";
import Tabletop from "../Tabletop/Tabletop";
import Button from "../Button/Button";
import Message from "../Message/Message";
import { useRobotApi } from "../../hook/useRobotApi";
import "./App.css";
import { ROTATE_DIRECTIONS } from "../../../../shared/constants/robot.constants";

const App = () => {
	const { robot, reportMessage, loading, error, doCommand, retry } =
		useRobotApi();

	const isDisabled = loading || error;

	// keyboard controls
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (isDisabled) {
				return;
			}

			switch (e.key) {
				case "ArrowLeft":
					doCommand("rotate", [ROTATE_DIRECTIONS.LEFT]);
					break;
				case "ArrowRight":
					doCommand("rotate", [ROTATE_DIRECTIONS.RIGHT]);
					break;
				case "ArrowUp":
					doCommand("move");
					break;
				case "ArrowDown":
					doCommand("report");
					break;
				default:
					break;
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [doCommand, isDisabled]);

	return (
		<div className="app">
			<Message text="Click to place the robot, use the buttons or arrows to move" />

			<Tabletop
				position={{ x: robot?.x, y: robot?.y }}
				facing={robot?.facing?.toLowerCase()}
				onCellClick={(pos) => doCommand("place", [pos])}
				isDisabled={isDisabled}
			/>

			<div className="d-flex">
				<Button
					label="↑ Move"
					onClick={() => doCommand("move")}
					isDisabled={isDisabled}
				/>
			</div>
			<div className="d-flex">
				<Button
					label="← Left"
					onClick={() => doCommand("rotate", [ROTATE_DIRECTIONS.LEFT])}
					isDisabled={isDisabled}
				/>
				<Button
					label="↓ Report"
					onClick={() => doCommand("report")}
					isDisabled={isDisabled}
				/>
				<Button
					label="→ Right"
					onClick={() => doCommand("rotate", [ROTATE_DIRECTIONS.RIGHT])}
					isDisabled={isDisabled}
				/>
			</div>

			{reportMessage && <Message text={reportMessage} />}

			{error && (
				<div className="d-flex column">
					<Message text={error} />
					<Button label="Retry" onClick={retry} />
				</div>
			)}
		</div>
	);
};

export default App;
