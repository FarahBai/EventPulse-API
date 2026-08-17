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
