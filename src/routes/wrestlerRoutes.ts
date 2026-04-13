import { Router } from "express";
import {
    createWrestler,
    deleteWrestler,
    getWrestlerById,
    getWrestlers,
    updateWrestler,
} from "../controllers/wrestlerController";

const wrestlerRoutes: Router = Router();

/**
 * @openapi
 * /wrestlers:
 *   get:
 *     summary: Get all wrestlers
 *     tags: [Wrestlers]
 *     responses:
 *       '200':
 *         description: Wrestler list
 *   post:
 *     summary: Create a wrestler
 *     tags: [Wrestlers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Wrestler'
 *     responses:
 *       '201':
 *         description: Wrestler created
 */
wrestlerRoutes.post("/", createWrestler);
wrestlerRoutes.get("/", getWrestlers);
/**
 * @openapi
 * /wrestlers/{id}:
 *   get:
 *     summary: Get wrestler by ID
 *     tags: [Wrestlers]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Wrestler found
 *       '404':
 *         description: Wrestler not found
 *   put:
 *     summary: Update wrestler by ID
 *     tags: [Wrestlers]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Wrestler updated
 *       '404':
 *         description: Wrestler not found
 *   delete:
 *     summary: Delete wrestler by ID
 *     tags: [Wrestlers]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Wrestler deleted
 *       '404':
 *         description: Wrestler not found
 */
wrestlerRoutes.get("/:id", getWrestlerById);
wrestlerRoutes.put("/:id", updateWrestler);
wrestlerRoutes.delete("/:id", deleteWrestler);

export default wrestlerRoutes;
