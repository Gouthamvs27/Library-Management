import { AppDataSource } from '../config/data-source';
import { User, UserRole } from '../models/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { ZodError } from 'zod';
import { TRegisterUserInput, TLoginUserInput } from '../utils/validation/auth.validation';
import { logger } from '../config/logger';

export class AuthService {
  private userRepository = AppDataSource.getRepository(User);

  async register(input: TRegisterUserInput) {
    const { username, email, password } = input;

    const existingUser = await this.userRepository.findOne({ where: [{ email }, { username }] });
    if (existingUser) {
      throw { statusCode: 409, message: 'User with this email or username already exists.' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = this.userRepository.create({
      username,
      email,
      password: hashedPassword,
      role: UserRole.MEMBER,
    });

    await this.userRepository.save(newUser);

    // Omit password from the returned user object
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async login(input: TLoginUserInput) {
    const { email, password } = input;

    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw { statusCode: 401, message: 'Invalid email or password.' };
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw { statusCode: 401, message: 'Invalid email or password.' };
    }

    const accessToken = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    const refreshToken = jwt.sign({ userId: user.id }, process.env.JWT_REFRESH_SECRET!, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    });

    return { accessToken, refreshToken };
  }
}
