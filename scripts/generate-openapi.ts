import fs from "fs";
import path from "path";
import { generateSwaggerSpec } from "../src/config/swaggerOptions";

const specs = generateSwaggerSpec();
const openApiOutputPath = path.resolve("./openapi.json");

fs.writeFileSync(openApiOutputPath, JSON.stringify(specs, null, 2));

console.log("OpenAPI specification generated successfully!");
