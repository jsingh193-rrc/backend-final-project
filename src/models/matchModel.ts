export type MatchStatus = "scheduled" | "completed";

export interface Match {
    id: string;
    eventName: string;
    wrestlerIds: string[];
    winnerId: string | null;
    status: MatchStatus;
    eventDate: string;
    createdAt: string;
}

export interface CreateMatchInput {
    eventName: string;
    wrestlerIds: string[];
    winnerId?: string | null;
    status?: MatchStatus;
    eventDate: string;
}

export interface UpdateMatchInput {
    eventName?: string;
    wrestlerIds?: string[];
    winnerId?: string | null;
    status?: MatchStatus;
    eventDate?: string;
}
