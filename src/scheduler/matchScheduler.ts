import cron, { ScheduledTask } from "node-cron";
import { matches } from "../data/store";

interface SchedulerStatus {
    enabled: boolean;
    cronExpression: string;
    lastRunAt: string | null;
    lastProcessed: number;
    lastAutoCompleted: number;
    totalAutoCompleted: number;
}

const DEFAULT_CRON_EXPRESSION = "*/30 * * * * *";

const schedulerStatus: SchedulerStatus = {
    enabled: true,
    cronExpression: process.env.MATCH_SCHEDULER_CRON || DEFAULT_CRON_EXPRESSION,
    lastRunAt: null,
    lastProcessed: 0,
    lastAutoCompleted: 0,
    totalAutoCompleted: 0,
};

let matchSchedulerTask: ScheduledTask | null = null;

export const runMatchSchedulerOnce = (): { processed: number; autoCompleted: number } => {
    const now = Date.now();
    let processed = 0;
    let autoCompleted = 0;

    matches.forEach((match) => {
        processed += 1;

        const matchTime = Date.parse(match.eventDate);
        if (Number.isNaN(matchTime)) {
            return;
        }

        if (match.status === "scheduled" && matchTime <= now && match.winnerId) {
            match.status = "completed";
            autoCompleted += 1;
        }
    });

    schedulerStatus.lastRunAt = new Date().toISOString();
    schedulerStatus.lastProcessed = processed;
    schedulerStatus.lastAutoCompleted = autoCompleted;
    schedulerStatus.totalAutoCompleted += autoCompleted;

    return { processed, autoCompleted };
};

export const startMatchScheduler = (): void => {
    if (process.env.SCHEDULER_ENABLED === "false") {
        schedulerStatus.enabled = false;
        return;
    }

    if (matchSchedulerTask) {
        return;
    }

    matchSchedulerTask = cron.schedule(schedulerStatus.cronExpression, () => {
        runMatchSchedulerOnce();
    });

    schedulerStatus.enabled = true;
};

export const getMatchSchedulerStatus = (): SchedulerStatus => {
    return schedulerStatus;
};
