
import "dotenv/config";
import express from "express";
import { pool } from "./config/db";
import { initializeDatabase } from "./database/init";
import urlRoutes from "./routers/url.routes";
import { validate } from "./middlewares/validate";
import { shortCodeParamSchema } from "./validators/url.validator";
import { redirectUrl } from "./controllers/url.controller";
import cors from "cors";
import { redisClient } from "./config/redis";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

app.use("/api/urls", urlRoutes);


app.get("/", (req, res) => {
    res.status(200).json({
        message: "URL Shortener API is running"
    });
});

app.get("/:shortCode", validate(shortCodeParamSchema, "params"), redirectUrl);


// Malformed JSON bodies and other unhandled errors
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err?.type === "entity.parse.failed") {
        res.status(400).json({ message: "Malformed JSON body" });
        return;
    }
    console.error("Unhandled error:", err);
    res.status(err?.status || 500).json({ message: "Internal server error" });
});



const startServer = async () => {
  try {
    // Check PostgreSQL connection
    await pool.query("SELECT NOW()");
    console.log("PostgreSQL connected successfully!");

    // Initialize database tables
    await initializeDatabase();

    // Connect Redis without waiting: connect() retries until Redis is reachable,
    // and requests fall back to PostgreSQL in the meantime
    redisClient
      .connect()
      .then(() => console.log("Redis connected successfully!"))
      .catch((error) => console.error("Redis connection failed:", error));

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);

    await pool.end();
    process.exit(1);
  }
};

startServer();
