import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middleware/error';
import authRoutes from './routes/auth.routes';
import bookRoutes from './routes/books.routes';
import reviewRoutes from './routes/reviews.routes';
import { mountSwagger } from './utils/swagger';

export const createApp = () => {
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/reviews', reviewRoutes);

mountSwagger(app);

app.use(errorHandler);
return app;
};