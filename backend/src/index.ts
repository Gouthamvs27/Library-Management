import 'reflect-metadata';
import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AppDataSource } from './config/data-source';
import { logger } from './config/logger';
import requestLogger from './middleware/requestLogger';
import errorHandler from './middleware/errorHandler';
import apiRoutes from './routes';

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use('/api', apiRoutes);

app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    logger.info('Data Source has been initialized!');
    app.listen(port, () => {
      logger.info(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    logger.error('Error during Data Source initialization:', err);
  });
