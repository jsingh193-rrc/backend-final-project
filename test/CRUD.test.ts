import request, { Response } from "supertest";
import app from "../src/app";
import { championships, matches, wrestlers } from "../src/data/store";

describe("Basic CRUD/API tests", () => {
    beforeEach(() => {
        wrestlers.length = 0;
        matches.length = 0;
        championships.length = 0;
    });

    it("creates a wrestler", async () => {
        const response: Response = await request(app).post("/api/v1/wrestlers").send({
            name: "Cody Rhodes",
            brand: "RAW",
            isActive: true,
        });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.name).toBe("Cody Rhodes");
    });

    it("rejects invalid match winner", async () => {
        const response: Response = await request(app).post("/api/v1/matches").send({
            eventName: "Main Event",
            wrestlerIds: ["w1", "w2"],
            winnerId: "w3",
            eventDate: new Date().toISOString(),
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("winnerId must be included in wrestlerIds");
    });

    it("rejects championship creation without title/brand", async () => {
        const response: Response = await request(app)
            .post("/api/v1/championships")
            .send({});

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("title and brand are required");
    });

    it("runs scheduler once and auto-completes eligible matches", async () => {
        const createMatchResponse: Response = await request(app)
            .post("/api/v1/matches")
            .send({
                eventName: "Past Match",
                wrestlerIds: ["w1", "w2"],
                winnerId: "w1",
                status: "scheduled",
                eventDate: "2024-01-01T00:00:00.000Z",
            });

        expect(createMatchResponse.status).toBe(201);

        const runOnceResponse: Response = await request(app)
            .post("/api/v1/scheduler/run-once")
            .send();

        expect(runOnceResponse.status).toBe(200);
        expect(runOnceResponse.body.autoCompleted).toBeGreaterThanOrEqual(1);

        const listMatchesResponse: Response = await request(app).get("/api/v1/matches");

        expect(listMatchesResponse.status).toBe(200);
        expect(listMatchesResponse.body[0].status).toBe("completed");
    });

    it("returns scheduler status", async () => {
        const response: Response = await request(app).get("/api/v1/scheduler/status");

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("enabled");
        expect(response.body).toHaveProperty("cronExpression");
        expect(response.body).toHaveProperty("lastRunAt");
        expect(response.body).toHaveProperty("lastProcessed");
        expect(response.body).toHaveProperty("lastAutoCompleted");
        expect(response.body).toHaveProperty("totalAutoCompleted");
    });

    it("runs scheduler once with no matches", async () => {
        const response: Response = await request(app)
            .post("/api/v1/scheduler/run-once")
            .send();

        expect(response.status).toBe(200);
        expect(response.body.processed).toBe(0);
        expect(response.body.autoCompleted).toBe(0);
    });
});
