import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import spec from '../docs/openapi.json' assert { type: 'json' };

export const mountSwagger = (app: Express) => {
app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
};