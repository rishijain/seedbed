import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/api/hello", async (c) => {
  const row = await c.env.DB.prepare(
    "SELECT value FROM app_info WHERE key = ?",
  )
    .bind("greeting")
    .first<{ value: string }>();

  if (!row) return c.json({ error: "greeting is missing" }, 500);
  return c.json({ message: row.value });
});

export default app;
