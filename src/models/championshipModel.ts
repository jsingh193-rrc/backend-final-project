export interface Championship {
    id: string;
    title: string;
    brand: string;
    currentChampionId: string | null;
    createdAt: string;
}

export interface CreateChampionshipInput {
    title: string;
    brand: string;
    currentChampionId?: string | null;
}

export interface UpdateChampionshipInput {
    title?: string;
    brand?: string;
    currentChampionId?: string | null;
}
