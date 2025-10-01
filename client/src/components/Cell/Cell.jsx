import "./Cell.css";
import Robot from "../Robot/Robot";

const Cell = ({ withRobot, robotFacing, onClick }) => {
	const robot = withRobot ? <Robot facing={robotFacing} /> : null;

	const handleCellClick = () => {
		if (!withRobot) {
			onClick();
		}
	};

	return (
		<div className="cell" onClick={handleCellClick}>
			{robot}
		</div>
	);
};

export default Cell;
