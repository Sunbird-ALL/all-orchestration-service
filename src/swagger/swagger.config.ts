import path from 'node:path';
import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'All Orchestration Service API',
            version: '1.0.0',
            description: 'API documentation for the All Orchestration Service - MongoDB Module',
            contact: {
                name: 'API Support',
                email: 'support@example.com'
            }
        },
        servers: [
            {
                url: '/api',
                description: 'API Server'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Enter your JWT token'
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    // Resolved from this file so it works both with ts-node (src/*.ts) and the compiled build
    // (dist/src/*.js). student and virtual_id are disabled modules, so their docs are skipped.
    apis: [
        path.join(__dirname, '../mongo_module/modules/!(student|virtual_id)/*.swagger.{ts,js}')
    ]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;

