import { Router } from "express";
import {
    getMatchSchedulerStatus,
    runMatchSchedulerOnce,
} from "../scheduler/matchScheduler";

const schedulerRoutes: Router = Router();

schedulerRoutes.get("/status", (_req, res) => {
    res.json(getMatchSchedulerStatus());
});

schedulerRoutes.post("/run-once", (_req, res) => {
    const result = runMatchSchedulerOnce();

    res.json({
        message: "Scheduler job executed",
        ...result,
    });
});

export default schedulerRoutes;
