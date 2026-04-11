import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-60b87be0/health", (c) => {
  return c.json({ status: "ok" });
});

// Directors
app.get("/make-server-60b87be0/directors", async (c) => {
  try {
    const directors = await kv.getByPrefix("director:");
    return c.json(directors);
  } catch (error) {
    console.error("Error fetching directors:", error);
    return c.json({ error: "Failed to fetch directors" }, 500);
  }
});

app.post("/make-server-60b87be0/directors", async (c) => {
  try {
    const data = await c.req.json();
    const id = Date.now().toString();
    const director = { ...data, id };
    await kv.set(`director:${id}`, director);
    return c.json(director, 201);
  } catch (error) {
    console.error("Error creating director:", error);
    return c.json({ error: "Failed to create director" }, 500);
  }
});

app.put("/make-server-60b87be0/directors/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const data = await c.req.json();
    const director = { ...data, id };
    await kv.set(`director:${id}`, director);
    return c.json(director);
  } catch (error) {
    console.error("Error updating director:", error);
    return c.json({ error: "Failed to update director" }, 500);
  }
});

app.delete("/make-server-60b87be0/directors/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`director:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting director:", error);
    return c.json({ error: "Failed to delete director" }, 500);
  }
});

// Burial Sites
app.get("/make-server-60b87be0/burial-sites", async (c) => {
  try {
    const sites = await kv.getByPrefix("burial-site:");
    return c.json(sites);
  } catch (error) {
    console.error("Error fetching burial sites:", error);
    return c.json({ error: "Failed to fetch burial sites" }, 500);
  }
});

app.post("/make-server-60b87be0/burial-sites", async (c) => {
  try {
    const data = await c.req.json();
    const id = Date.now().toString();
    const site = { ...data, id };
    await kv.set(`burial-site:${id}`, site);
    return c.json(site, 201);
  } catch (error) {
    console.error("Error creating burial site:", error);
    return c.json({ error: "Failed to create burial site" }, 500);
  }
});

app.delete("/make-server-60b87be0/burial-sites/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`burial-site:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting burial site:", error);
    return c.json({ error: "Failed to delete burial site" }, 500);
  }
});

Deno.serve(app.fetch);
