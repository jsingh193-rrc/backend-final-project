import { Router } from "express";
import {
    createChampionship,
    deleteChampionship,
    getChampionshipById,
    getChampionships,
    updateChampionship,
} from "../controllers/championshipController";

const championshipRoutes: Router = Router();

/**
 * @openapi
 * /championships:
 *   get:
 *     summary: Get all championships
 *     tags: [Championships]
 *     responses:
 *       '200':
 *         description: Championship list
 *   post:
 *     summary: Create a championship
 *     tags: [Championships]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Championship'
 *     responses:
 *       '201':
 *         description: Championship created
 */
championshipRoutes.post("/", createChampionship);
championshipRoutes.get("/", getChampionships);
/**
 * @openapi
 * /championships/{id}:
 *   get:
 *     summary: Get championship by ID
 *     tags: [Championships]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Championship found
 *       '404':
 *         description: Championship not found
 *   put:
 *     summary: Update championship by ID
 *     tags: [Championships]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Championship updated
 *       '404':
 *         description: Championship not found
 *   delete:
 *     summary: Delete championship by ID
 *     tags: [Championships]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Championship deleted
 *       '404':
 *         description: Championship not found
 */
championshipRoutes.get("/:id", getChampionshipById);
championshipRoutes.put("/:id", updateChampionship);
championshipRoutes.delete("/:id", deleteChampionship);

export default championshipRoutes;
