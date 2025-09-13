import { AppDataSource } from '../config/data-source';
import { User } from '../models/User';
import { TUpdateUserInput } from '../utils/validation/user.validation';

export class UserService {
  private userRepository = AppDataSource.getRepository(User);

  async getUsers() {
    const users = await this.userRepository.find();
    // Omit password from all user objects
    return users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }
    // Omit password from the user object
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async updateUser(id: string, input: TUpdateUserInput) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
        throw { statusCode: 404, message: 'User not found' };
    }
    Object.assign(user, input);
    const updatedUser = await this.userRepository.save(user);
    // Omit password from the returned user object
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }
}
