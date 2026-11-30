import { buildApp } from "./app.js";

//Build the application
const app = buildApp();

//Start the server
const start = async (): Promise<void> => {
  try {
    await app.listen({
      port: 3000,
      host: "127.0.0.1",
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

//Start the application
await start();
