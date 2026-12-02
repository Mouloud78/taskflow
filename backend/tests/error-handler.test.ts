import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

const app = buildApp();

// Create a route that simulates a client error.
app.get("/test-error", async () => {
  const error = new Error("Bad Request");

  Object.assign(error, { statusCode: 400 });

  throw error;
});

// Create a route that simulates an unexpected server error.
app.get("/test-server-error", async () => {
  throw new Error("Database connection failed: sensitive details");
});

// Define the error handler tests.
describe("Error handler", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return HTTP 400 for a client error", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/test-error",
    });

    expect(response.statusCode).toBe(400);
  });

  it("should return the expected JSON response for a client error", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/test-error",
    });

    expect(response.json()).toEqual({
      status: "error",
      message: "Bad Request",
    });
  });

  it("should return HTTP 500 for an unexpected server error", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/test-server-error",
    });

    expect(response.statusCode).toBe(500);
  });

  it("should hide technical details from the server error response", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/test-server-error",
    });

    expect(response.json()).toEqual({
      status: "error",
      message: "Internal server error",
    });
  });
});
