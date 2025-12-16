import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import ideaRoutes from "./routes/ideaRoutes.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", ideaRoutes);

app.use((err, _req, res, _next) => {
  // Generic error handler keeps responses consistent
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Something went wrong",
  });
});

export default app;

