import express, { Express } from "express";
import championshipRoutes from "./routes/championshipRoutes";
import matchRoutes from "./routes/matchRoutes";

// Initialize Express application
const app: Express = express();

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

app.use("/api/v1/championships", championshipRoutes);
app.use("/api/v1/matches", matchRoutes);

export default app;