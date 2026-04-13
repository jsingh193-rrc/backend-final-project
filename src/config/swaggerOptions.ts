import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "WWE Management API Documentation",
            version: "1.0.0",
            description: "API documentation for WWE capstone resources.",
        },
        servers: [
            {
                url: process.env.SWAGGER_SERVER_URL || "http://localhost:3000/api/v1",
                description: "Local server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
        paths: {
            "/health": {
                get: {
                    summary: "Health check",
                    tags: ["Health"],
                    responses: {
                        "200": {
                            description: "Service is healthy",
                        },
                    },
                },
            },
        },
    },
    apis: ["./src/routes/*.ts", "./src/validations/*.ts"],
};

export const generateSwaggerSpec = (): object => {
    return swaggerJsdoc(swaggerOptions);
};
