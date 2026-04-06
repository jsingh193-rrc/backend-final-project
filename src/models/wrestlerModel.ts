export interface Wrestler {
    id: string;
    name: string;
    brand: string;
    isActive: boolean;
    createdAt: string;
}

export interface CreateWrestlerInput {
    name: string;
    brand: string;
    isActive?: boolean;
}

export interface UpdateWrestlerInput {
    name?: string;
    brand?: string;
    isActive?: boolean;
}
