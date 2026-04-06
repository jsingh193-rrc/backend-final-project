import { Router } from "express";
import {
    createMatch,
    deleteMatch,
    getMatchById,
    getMatches,
    updateMatch,
} from "../controllers/matchController";

const matchRoutes: Router = Router();

matchRoutes.post("/", createMatch);
matchRoutes.get("/", getMatches);
matchRoutes.get("/:id", getMatchById);
matchRoutes.put("/:id", updateMatch);
matchRoutes.delete("/:id", deleteMatch);

export default matchRoutes;
