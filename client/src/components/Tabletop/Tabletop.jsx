import Cell from "../Cell/Cell";
import { ROWS_COLUMNS_COUNT } from "../../../../shared/constants/robot.constants";
import "./Tabletop.css";

const mapCellYToIndex = (y) => ROWS_COLUMNS_COUNT - y - 1;

const mapIndexToCellY = (index) => ROWS_COLUMNS_COUNT - index - 1;

const Tabletop = ({ position, facing, onCellClick, isDisabled }) => {
	const handleCellClick = (x, y) => {
		if (isDisabled) {
			return;
		}

		console.log("click", x, y);
		if (onCellClick) {
			onCellClick({ x, y });
		}
	};

	return (
		<div className={`tabletop${isDisabled ? " disabled" : ""}`}>
			{Array.from({ length: ROWS_COLUMNS_COUNT }).map((_, rowIndex) => (
				<div className="row" key={rowIndex}>
					{Array.from({ length: ROWS_COLUMNS_COUNT }).map((_, columnIndex) => (
						<Cell
							key={columnIndex}
							withRobot={
								position?.x === columnIndex &&
								mapCellYToIndex(position?.y) === rowIndex
							}
							robotFacing={facing}
							onClick={() =>
								handleCellClick(columnIndex, mapIndexToCellY(rowIndex))
							}
						/>
					))}
				</div>
			))}
		</div>
	);
};

export default Tabletop;
