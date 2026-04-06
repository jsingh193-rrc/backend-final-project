import { randomUUID } from "crypto";
import { Request, Response } from "express";
import { matches } from "../data/store";
import { CreateMatchInput, Match, UpdateMatchInput } from "../models/matchModel";

export const createMatch = (req: Request, res: Response): void => {
    const {
        eventName,
        wrestlerIds,
        winnerId = null,
        status = "scheduled",
        eventDate,
    } = req.body as CreateMatchInput;

    if (!eventName || !eventDate || !wrestlerIds || wrestlerIds.length < 2) {
        res.status(400).json({
            message: "eventName, eventDate and at least 2 wrestlerIds are required",
        });
        return;
    }

    if (winnerId && !wrestlerIds.includes(winnerId)) {
        res.status(400).json({ message: "winnerId must be included in wrestlerIds" });
        return;
    }

    const match: Match = {
        id: randomUUID(),
        eventName,
        wrestlerIds,
        winnerId,
        status,
        eventDate,
        createdAt: new Date().toISOString(),
    };

    matches.push(match);
    res.status(201).json(match);
};

export const getMatches = (_req: Request, res: Response): void => {
    res.json(matches);
};

export const getMatchById = (req: Request, res: Response): void => {
    const match: Match | undefined = matches.find((item) => item.id === req.params.id);

    if (!match) {
        res.status(404).json({ message: "Match not found" });
        return;
    }

    res.json(match);
};

export const updateMatch = (req: Request, res: Response): void => {
    const index: number = matches.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Match not found" });
        return;
    }

    const updates: UpdateMatchInput = req.body as UpdateMatchInput;
    const nextWrestlerIds: string[] = updates.wrestlerIds || matches[index].wrestlerIds;
    const nextWinnerId: string | null =
        updates.winnerId !== undefined ? updates.winnerId : matches[index].winnerId;

    if (nextWrestlerIds.length < 2) {
        res.status(400).json({ message: "At least 2 wrestlerIds are required" });
        return;
    }

    if (nextWinnerId && !nextWrestlerIds.includes(nextWinnerId)) {
        res.status(400).json({ message: "winnerId must be included in wrestlerIds" });
        return;
    }

    matches[index] = { ...matches[index], ...updates };
    res.json(matches[index]);
};

export const deleteMatch = (req: Request, res: Response): void => {
    const index: number = matches.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Match not found" });
        return;
    }

    matches.splice(index, 1);
    res.status(204).send();
};
