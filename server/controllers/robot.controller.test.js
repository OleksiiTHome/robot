import request from "supertest";
import should from "should";

import app from "../index.js";
import db from "../db/robot.db.js";

describe("Robot API Business Logic", function () {
	beforeEach(() => {
		db.prepare("DELETE FROM robot_history").run();
	});

	it("should place robot on the table", async function () {
		const res = await request(app)
			.post("/api/robot/place")
			.send({ x: 0, y: 0 });
		res.status.should.equal(200);
		res.body.should.have.properties({
			command: "PLACE",
			x: 0,
			y: 0,
			facing: "NORTH",
		});
	});

	it("should not allow placing robot outside the table", async function () {
		const res = await request(app)
			.post("/api/robot/place")
			.send({ x: 10, y: 10 });
		res.status.should.equal(500); // your controller maps HttpError to 500
		res.body.should.have.property("error").which.match(/Invalid placement/);
	});

	it("should move robot one step north", async function () {
		await request(app).post("/api/robot/place").send({ x: 0, y: 0 });
		const res = await request(app).post("/api/robot/move");
		res.status.should.equal(200);
		res.body.should.have.properties({
			status: "MOVE",
			x: 0,
			y: 1,
			facing: "NORTH",
		});
	});

	it("should not move robot off the table", async function () {
		await request(app).post("/api/robot/place").send({ x: 0, y: 4 }); // at edge
		const res = await request(app).post("/api/robot/move");
		res.status.should.equal(200);
		res.body.should.have.properties({
			status: "MOVE",
			x: 0,
			y: 4,
			facing: "NORTH",
		});
	});

	it("should handle multiple moves and rotations correctly", async function () {
		await request(app).post("/api/robot/place").send({ x: 0, y: 0 });

		// Move north to (0,1)
		await request(app).post("/api/robot/move");

		// Rotate right facing EAST
		await request(app).post("/api/robot/rotate").send({ direction: "RIGHT" });

		// Move east to (1,1)
		await request(app).post("/api/robot/move");

		// Move east to (2,1)
		await request(app).post("/api/robot/move");

		// Rotate left facing NORTH again
		await request(app).post("/api/robot/rotate").send({ direction: "LEFT" });

		// Move north to (2,2)
		await request(app).post("/api/robot/move");

		const res = await request(app).get("/api/robot/report");
		res.status.should.equal(200);

		res.body.should.have.properties({
			x: 2,
			y: 2,
			facing: "NORTH",
		});
	});

	it("should rotate robot right correctly", async function () {
		await request(app).post("/api/robot/place").send({ x: 1, y: 1 });
		const res = await request(app)
			.post("/api/robot/rotate")
			.send({ direction: "RIGHT" });
		res.status.should.equal(200);
		res.body.facing.should.equal("EAST");
	});

	it("should report latest position", async function () {
		await request(app).post("/api/robot/place").send({ x: 2, y: 2 });
		// should not place since it is out of bounds
		await request(app).post("/api/robot/place").send({ x: 3, y: 5 });
		// should place fine
		await request(app).post("/api/robot/place").send({ x: 3, y: 1 });
		await request(app).post("/api/robot/rotate").send({ direction: "RIGHT" });
		const res = await request(app).get("/api/robot/report");
		res.status.should.equal(200);
		res.body.should.have.properties({ x: 3, y: 1, facing: "EAST" });
	});
});
