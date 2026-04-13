import express, { Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import championshipRoutes from "./routes/championshipRoutes";
import { getCorsOptions } from "./config/corsConfig";
import { getHelmetConfig } from "./config/helmetConfig";
import setupSwagger from "./config/swagger";
import matchRoutes from "./routes/matchRoutes";
import schedulerRoutes from "./routes/schedulerRoutes";
import wrestlerRoutes from "./routes/wrestlerRoutes";

dotenv.config();

// Initialize Express application
const app: Express = express();

app.use(getHelmetConfig());
app.use(cors(getCorsOptions()));
app.use(express.json());

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

setupSwagger(app);

app.use("/api/v1/championships", championshipRoutes);
app.use("/api/v1/matches", matchRoutes);
app.use("/api/v1/scheduler", schedulerRoutes);
app.use("/api/v1/wrestlers", wrestlerRoutes);

export default app;