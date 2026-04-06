import { randomUUID } from "crypto";
import { Request, Response } from "express";
import { wrestlers } from "../data/store";
import {
    CreateWrestlerInput,
    UpdateWrestlerInput,
    Wrestler,
} from "../models/wrestlerModel";

export const createWrestler = (req: Request, res: Response): void => {
    const { name, brand, isActive = true } = req.body as CreateWrestlerInput;

    if (!name || !brand) {
        res.status(400).json({ message: "name and brand are required" });
        return;
    }

    const wrestler: Wrestler = {
        id: randomUUID(),
        name,
        brand,
        isActive,
        createdAt: new Date().toISOString(),
    };

    wrestlers.push(wrestler);
    res.status(201).json(wrestler);
};

export const getWrestlers = (_req: Request, res: Response): void => {
    res.json(wrestlers);
};

export const getWrestlerById = (req: Request, res: Response): void => {
    const wrestler: Wrestler | undefined = wrestlers.find(
        (item) => item.id === req.params.id,
    );

    if (!wrestler) {
        res.status(404).json({ message: "Wrestler not found" });
        return;
    }

    res.json(wrestler);
};

export const updateWrestler = (req: Request, res: Response): void => {
    const index: number = wrestlers.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Wrestler not found" });
        return;
    }

    const updates: UpdateWrestlerInput = req.body as UpdateWrestlerInput;
    wrestlers[index] = { ...wrestlers[index], ...updates };

    res.json(wrestlers[index]);
};

export const deleteWrestler = (req: Request, res: Response): void => {
    const index: number = wrestlers.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        res.status(404).json({ message: "Wrestler not found" });
        return;
    }

    wrestlers.splice(index, 1);
    res.status(204).send();
};
