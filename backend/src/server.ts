//Import Fastify
import Fastify from "fastify";

//Create the server instance
const app = Fastify({
  /**enables Fastify's built-in logger, which is based on Pino.
    - It will allow us, in particular, to see:
    - Received HTTP requests.
    - Server startup information.
    - Errors.
    - Information useful for debugging.
   */
  logger: true,
});

//Defining our first route
app.get("/health", async () => {
  return {
    status: "ok",
    application: "TaskFlow",
  };
});

//Create the startup function an asynchronous function that will be responsible for starting the server.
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

//Start the server
await start();
