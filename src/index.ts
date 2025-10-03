import { Container, getContainer, getRandom } from "@cloudflare/containers";
import { Hono } from "hono";

export class EMAIL_CONTAINER extends Container<Env> {
  // Port the container listens on (default: 8080)
  defaultPort = 8080;
  // Time before container sleeps due to inactivity (default: 30s)
  sleepAfter = "2m";
  // Environment variables passed to the container
  envVars = {
    MESSAGE: "I was passed in via the container class!",
  };

  // Optional lifecycle hooks
  override onStart() {
    console.log("Container successfully started");
  }

  override onStop() {
    console.log("Container successfully shut down");
  }

  override onError(error: unknown) {
    console.log("Container error:", error);
  }
}

// Create Hono app with proper typing for Cloudflare Workers
const app = new Hono<{
  Bindings: Env;
}>();

app.get("/", async (c) => {
  const container = c.env.EMAIL_CONTAINER.getByName(c.req.path);
  return await container.fetch(c.req.raw);
});



export default app;
