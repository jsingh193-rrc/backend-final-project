import { Router } from "express";
import {
    createWrestler,
    deleteWrestler,
    getWrestlerById,
    getWrestlers,
    updateWrestler,
} from "../controllers/wrestlerController";

const wrestlerRoutes: Router = Router();

wrestlerRoutes.post("/", createWrestler);
wrestlerRoutes.get("/", getWrestlers);
wrestlerRoutes.get("/:id", getWrestlerById);
wrestlerRoutes.put("/:id", updateWrestler);
wrestlerRoutes.delete("/:id", deleteWrestler);

export default wrestlerRoutes;
