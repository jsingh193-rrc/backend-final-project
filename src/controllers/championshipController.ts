import { randomUUID } from "crypto";
import { Request, Response } from "express";
import { championships } from "../data/store";
import {
    Championship,
    CreateChampionshipInput,
    UpdateChampionshipInput,
} from "../models/championshipModel";

export const createChampionship = (req: Request, res: Response): void => {
    const {
        title,
        brand,
        currentChampionId = null,
    } = req.body as CreateChampionshipInput;

    if (!title || !brand) {
        res.status(400).json({ message: "title and brand are required" });
        return;
    }

    const championship: Championship = {
        id: randomUUID(),
        title,
        brand,
        currentChampionId,
        createdAt: new Date().toISOString(),
    };

    championships.push(championship);
    res.status(201).json(championship);
};

export const getChampionships = (_req: Request, res: Response): void => {
    res.json(championships);
};

export const getChampionshipById = (req: Request, res: Response): void => {
    const championship: Championship | undefined = championships.find(
        (item) => item.id === req.params.id,
    );

    if (!championship) {
        res.status(404).json({ message: "Championship not found" });
        return;
    }

    res.json(championship);
};

export const updateChampionship = (req: Request, res: Response): void => {
    const index: number = championships.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Championship not found" });
        return;
    }

    const updates: UpdateChampionshipInput = req.body as UpdateChampionshipInput;
    championships[index] = { ...championships[index], ...updates };

    res.json(championships[index]);
};

export const deleteChampionship = (req: Request, res: Response): void => {
    const index: number = championships.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Championship not found" });
        return;
    }

    championships.splice(index, 1);
    res.status(204).send();
};
