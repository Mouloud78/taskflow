import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

const app = buildApp();

// Define the health route tests.
describe("GET /health", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return HTTP 200", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/health",
    });

    expect(response.statusCode).toBe(200);
  });

  it("should return the expected JSON response", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/health",
    });

    expect(response.json()).toEqual({
      status: "ok",
      application: "TaskFlow",
    });
  });
});
