import request from "supertest";
import app from "../app.js";

describe("MetroSync Live API", () => {
  test("GET /health should return status ok", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  test("POST /api/v1/auth/login should reject missing credentials", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({});

    expect(response.statusCode).toBe(400);
  });

  test("POST /api/v1/auth/login should reject invalid email", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: "not-an-email",
        password: "Admin123!",
      });

    expect(response.statusCode).toBe(400);
  });

  test("POST /api/v1/auth/login should reject missing password", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: "admin@metrosync.com",
      });

    expect(response.statusCode).toBe(400);
  });

  test("POST /api/v1/auth/login should return a token for valid credentials", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: "admin@metrosync.com",
        password: "Admin123!",
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeDefined();
    expect(typeof response.body.token).toBe("string");
  });

  test("POST /api/v1/stations/helwan/announcements should reject unauthenticated requests", async () => {
    const response = await request(app)
      .post("/api/v1/stations/helwan/announcements")
      .send({
        text: "Test announcement",
      });

    expect(response.statusCode).toBe(401);
  });

  test("GET /api/v1/stations should return stations", async () => {
    const response = await request(app).get("/api/v1/stations");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("GET announcements for Helwan station should return an array", async () => {
    const response = await request(app)
      .get("/api/v1/stations/helwan/announcements");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
