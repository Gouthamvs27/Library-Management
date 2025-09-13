import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    synchronize: false, // Set to false for production, use migrations instead
    logging: process.env.NODE_ENV === 'development',
    entities: [__dirname + '/../models/**/*.ts'],
    migrations: [__dirname + '/../../database/migrations/**/*.ts'],
    subscribers: [],
});
