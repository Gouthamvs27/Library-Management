import { AuthService } from './auth.service';
import { AppDataSource } from '../config/data-source';
import { User } from '../models/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// Mock the dependencies
jest.mock('bcrypt');
jest.mock('jsonwebtoken');
jest.mock('../config/data-source', () => ({
  AppDataSource: {
    getRepository: jest.fn().mockReturnValue({
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    }),
  },
}));

describe('AuthService', () => {
  let authService: AuthService;
  let userRepository: any;

  beforeEach(() => {
    authService = new AuthService();
    userRepository = AppDataSource.getRepository(User);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const input = { username: 'testuser', email: 'test@example.com', password: 'password123' };

      userRepository.findOne.mockResolvedValue(null);
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedpassword');
      userRepository.create.mockReturnValue({ ...input, password: 'hashedpassword' });
      userRepository.save.mockResolvedValue({ id: '1', ...input, password: 'hashedpassword' });

      const result = await authService.register(input);

      expect(userRepository.findOne).toHaveBeenCalledWith({ where: [{ email: input.email }, { username: input.username }] });
      expect(bcrypt.hash).toHaveBeenCalledWith('password123', 10);
      expect(userRepository.create).toHaveBeenCalledWith({ ...input, password: 'hashedpassword', role: 'member' });
      expect(userRepository.save).toHaveBeenCalled();
      expect(result).toHaveProperty('id');
      expect(result).not.toHaveProperty('password');
    });

    it('should throw an error if user already exists', async () => {
      const input = { username: 'testuser', email: 'test@example.com', password: 'password123' };
      userRepository.findOne.mockResolvedValue({ id: '1', ...input });

      await expect(authService.register(input)).rejects.toEqual({
        statusCode: 409,
        message: 'User with this email or username already exists.',
      });
    });
  });

  describe('login', () => {
    it('should return tokens on successful login', async () => {
      const input = { email: 'test@example.com', password: 'password123' };
      const user = { id: '1', email: input.email, password: 'hashedpassword', role: 'member' };

      userRepository.findOne.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (jwt.sign as jest.Mock).mockReturnValue('sometoken');

      const result = await authService.login(input);

      expect(userRepository.findOne).toHaveBeenCalledWith({ where: { email: input.email } });
      expect(bcrypt.compare).toHaveBeenCalledWith('password123', 'hashedpassword');
      expect(jwt.sign).toHaveBeenCalledTimes(2);
      expect(result).toEqual({ accessToken: 'sometoken', refreshToken: 'sometoken' });
    });

    it('should throw an error for invalid credentials', async () => {
        const input = { email: 'test@example.com', password: 'wrongpassword' };
        const user = { id: '1', email: input.email, password: 'hashedpassword', role: 'member' };

        userRepository.findOne.mockResolvedValue(user);
        (bcrypt.compare as jest.Mock).mockResolvedValue(false);

        await expect(authService.login(input)).rejects.toEqual({
          statusCode: 401,
          message: 'Invalid email or password.',
        });
      });
  });
});
