import { Router } from "express";
import {
    createMatch,
    deleteMatch,
    getMatchById,
    getMatches,
    updateMatch,
} from "../controllers/matchController";

const matchRoutes: Router = Router();

/**
 * @openapi
 * /matches:
 *   get:
 *     summary: Get all matches
 *     tags: [Matches]
 *     responses:
 *       '200':
 *         description: Match list
 *   post:
 *     summary: Create a match
 *     tags: [Matches]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Match'
 *     responses:
 *       '201':
 *         description: Match created
 */
matchRoutes.post("/", createMatch);
matchRoutes.get("/", getMatches);
/**
 * @openapi
 * /matches/{id}:
 *   get:
 *     summary: Get match by ID
 *     tags: [Matches]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Match found
 *       '404':
 *         description: Match not found
 *   put:
 *     summary: Update match by ID
 *     tags: [Matches]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Match updated
 *       '404':
 *         description: Match not found
 *   delete:
 *     summary: Delete match by ID
 *     tags: [Matches]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Match deleted
 *       '404':
 *         description: Match not found
 */
matchRoutes.get("/:id", getMatchById);
matchRoutes.put("/:id", updateMatch);
matchRoutes.delete("/:id", deleteMatch);

export default matchRoutes;
