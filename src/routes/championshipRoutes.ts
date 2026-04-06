import { Router } from "express";
import {
    createChampionship,
    deleteChampionship,
    getChampionshipById,
    getChampionships,
    updateChampionship,
} from "../controllers/championshipController";

const championshipRoutes: Router = Router();

championshipRoutes.post("/", createChampionship);
championshipRoutes.get("/", getChampionships);
championshipRoutes.get("/:id", getChampionshipById);
championshipRoutes.put("/:id", updateChampionship);
championshipRoutes.delete("/:id", deleteChampionship);

export default championshipRoutes;
