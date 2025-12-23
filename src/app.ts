import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { featureFlagRoutes } from './routes/feature-flag.routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/features', featureFlagRoutes);

app.use(errorHandler);

export default app;
