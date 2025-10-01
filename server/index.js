import express from "express";
import cors from "cors";
import robotRoutes from "./routes.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Register routes
app.use("/api/robot", robotRoutes);

// Only start listening if NOT in test mode
if (process.env.NODE_ENV !== "test") {
	const PORT = process.env.PORT || 3000;
	app.listen(PORT, () => {
		console.log(`Server running at http://localhost:${PORT}`);
	});
}

export default app;
