import "./Button.css";

const Button = ({ onClick, label, isDisabled = false }) => (
	<button className="btn" onClick={onClick} disabled={isDisabled}>
		{label}
	</button>
);

export default Button;
