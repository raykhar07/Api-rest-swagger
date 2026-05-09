"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.options = void 0;
exports.options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Task API',
            version: '1.0.0',
            description: 'API para gestionar tareas utilizando Express y Lowdb',
        },
        servers: [{
                url: 'http://localhost:3000',
            }]
    },
    apis: ['./src/routes/*.ts']
};
//# sourceMappingURL=swaggerOptions.js.map