import app from "./app";
import { Server } from "http";
import { startMatchScheduler } from "./scheduler/matchScheduler";

const PORT: string | number = process.env.PORT || 3000;

const server: Server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    startMatchScheduler();
});

export { server };