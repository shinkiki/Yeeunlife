import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const legacyRoutePrefix = "/make-server-60b87be0";
const allowedOrigins = (Deno.env.get("PUBLIC_SITE_ORIGIN") ?? "http://localhost:5173,http://127.0.0.1:5173,https://shinkiki.github.io")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const adminApiToken = Deno.env.get("SUPABASE_FUNCTIONS_ADMIN_TOKEN");

function normalizeRoutePath(path: string) {
  if (path.startsWith(legacyRoutePrefix)) {
    const normalizedPath = path.slice(legacyRoutePrefix.length);
    return normalizedPath || "/";
  }

  return path;
}

function registerGet(path: string, handler: (c: any) => Promise<Response> | Response) {
  app.get(path, handler);
  app.get(`${legacyRoutePrefix}${path}`, handler);
}

function registerPost(path: string, handler: (c: any) => Promise<Response> | Response) {
  app.post(path, handler);
  app.post(`${legacyRoutePrefix}${path}`, handler);
}

function registerPut(path: string, handler: (c: any) => Promise<Response> | Response) {
  app.put(path, handler);
  app.put(`${legacyRoutePrefix}${path}`, handler);
}

function registerDelete(path: string, handler: (c: any) => Promise<Response> | Response) {
  app.delete(path, handler);
  app.delete(`${legacyRoutePrefix}${path}`, handler);
}

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: (origin) => {
      if (!origin) {
        return "";
      }

      return allowedOrigins.includes(origin) ? origin : "";
    },
    allowHeaders: ["Content-Type", "Authorization", "x-admin-token"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

app.use("*", async (c, next) => {
  if (c.req.method === "OPTIONS") {
    await next();
    return;
  }

  const normalizedPath = normalizeRoutePath(c.req.path);
  if (normalizedPath === "/health") {
    await next();
    return;
  }

  if (!adminApiToken) {
    return c.json({ error: "Admin API is disabled." }, 503);
  }

  const providedToken = c.req.header("x-admin-token");
  if (!providedToken || providedToken !== adminApiToken) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  await next();
});

// Health check endpoint
registerGet("/health", (c: any) => {
  return c.json({ status: "ok" });
});

// Directors
registerGet("/directors", async (c: any) => {
  try {
    const directors = await kv.getByPrefix("director:");
    return c.json(directors);
  } catch (error) {
    console.error("Error fetching directors:", error);
    return c.json({ error: "Failed to fetch directors" }, 500);
  }
});

registerPost("/directors", async (c: any) => {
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

registerPut("/directors/:id", async (c: any) => {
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

registerDelete("/directors/:id", async (c: any) => {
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
registerGet("/burial-sites", async (c: any) => {
  try {
    const sites = await kv.getByPrefix("burial-site:");
    return c.json(sites);
  } catch (error) {
    console.error("Error fetching burial sites:", error);
    return c.json({ error: "Failed to fetch burial sites" }, 500);
  }
});

registerPost("/burial-sites", async (c: any) => {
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

registerDelete("/burial-sites/:id", async (c: any) => {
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
