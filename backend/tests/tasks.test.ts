import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

//Construit l'application
const app = buildApp();

//Regroupe les tests
describe("POST /tasks", () => {
  //Prépare l'application
  beforeAll(async () => {
    await app.ready();
  });

  //ferme l'application
  afterAll(async () => {
    await app.close();
  });

  it("should return HTTP 201", async () => {
    //Simule une requête HTTP
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare project documentation",
        description: "Write the initial documentation.",
        priority: "high",
      },
    });

    //Vérifie le statut HTTP
    expect(response.statusCode).toBe(201);

    expect(response.json()).toEqual({
      status: "success",
      data: {
        title: "Prepare project documentation",
        description: "Write the initial documentation.",
        priority: "high",
      },
    });
  });

  it("should reject a task with an invalid title", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "AB",
        description: "A short title",
        priority: "high",
      },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      status: "error",
      message: "Validation failed",
      errors: [
        {
          path: "title",
          message: "Too small: expected string to have >=3 characters",
        },
      ],
    });
  });

  it("should create a task without description", async () => {
    //Simule une requête HTTP
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Prepare project documentation 2",
        priority: "low",
      },
    });

    //Vérifie le statut HTTP
    expect(response.statusCode).toBe(201);

    expect(response.json()).toEqual({
      status: "success",
      data: {
        title: "Prepare project documentation 2",
        priority: "low",
      },
    });
  });

  it("should reject a task with an invalid priority", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "ABCD",
        description: "an other test",
        priority: "urgent",
      },
    });

    expect(response.statusCode).toBe(400);

    expect(response.json()).toEqual({
      status: "error",
      message: "Validation failed",
      errors: [
        {
          path: "priority",
          message: 'Invalid option: expected one of "low"|"medium"|"high"',
        },
      ],
    });
  });
});
