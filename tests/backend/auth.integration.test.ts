import request from 'supertest';
import express from 'express';
import apiRoutes from '../../backend/src/routes';
import errorHandler from '../../backend/src/middleware/errorHandler';
import { AppDataSource } from '../../backend/src/config/data-source';

// Mock the database connection
jest.mock('../../backend/src/config/data-source', () => ({
  AppDataSource: {
    initialize: jest.fn().mockResolvedValue(null),
    getRepository: jest.fn().mockReturnValue({
        findOne: jest.fn(),
        create: jest.fn(),
        save: jest.fn(),
      }),
  },
}));

const app = express();
app.use(express.json());
app.use('/api', apiRoutes);
app.use(errorHandler);

describe('Auth Routes', () => {
  let userRepository: any;

  beforeEach(() => {
    userRepository = AppDataSource.getRepository({});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    it('should register a user and return 201', async () => {
      const userData = { username: 'newuser', email: 'new@example.com', password: 'password123' };

      userRepository.findOne.mockResolvedValue(null);
      userRepository.create.mockReturnValue(userData);
      userRepository.save.mockResolvedValue({ id: 'someid', ...userData });

      const res = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(res.statusCode).toEqual(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data).not.toHaveProperty('password');
    });

    it('should return 400 for invalid data', async () => {
        const userData = { username: 'newuser', email: 'invalid-email', password: '123' };

        const res = await request(app)
          .post('/api/auth/register')
          .send(userData);

        expect(res.statusCode).toEqual(400);
        expect(res.body.success).toBe(false);
        expect(res.body.message).toBe('Validation failed');
      });
  });
});
