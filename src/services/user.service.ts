import { userModel } from '../models/user.model';
import { hashPassword } from '../utils/password.utils';
import { ConflictError, ForbiddenError, NotFoundError } from '../utils/errors';
import { User, UserRole } from '../types';

export interface CreateUserByAdminInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface UpdateUserByAdminInput {
  firstName?: string;
  lastName?: string;
  role?: UserRole;
}

type SafeUser = Omit<User, 'password'>;

export class UserService {
  async getOrganizationUsers(organizationId: string): Promise<SafeUser[]> {
    return userModel.findByOrganization(organizationId);
  }

  async getAssignableUsers(organizationId: string): Promise<Array<Pick<SafeUser, 'id' | 'firstName' | 'lastName' | 'email' | 'role'>>> {
    const users = await userModel.findByOrganization(organizationId);
    return users.map((user) => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    }));
  }

  async createUser(input: CreateUserByAdminInput, organizationId: string): Promise<SafeUser> {
    const existingUser = await userModel.findByEmail(input.email);
    if (existingUser) {
      throw new ConflictError('Email already registered');
    }

    const password = await hashPassword(input.password);
    const user = await userModel.create({
      ...input,
      password,
      organizationId,
    });

    const { password: _password, ...safeUser } = user;
    return safeUser;
  }

  async updateUser(
    userId: string,
    input: UpdateUserByAdminInput,
    organizationId: string,
    requesterId: string
  ): Promise<SafeUser> {
    const existingUser = await userModel.findById(userId);
    if (!existingUser || existingUser.organizationId !== organizationId) {
      throw new NotFoundError('User not found');
    }

    if (requesterId === userId && input.role && input.role !== 'ADMIN') {
      throw new ForbiddenError('Admins cannot change their own role');
    }

    const updated = await userModel.update(userId, input);
    if (!updated) {
      throw new NotFoundError('User not found');
    }

    const { password: _password, ...safeUser } = updated;
    return safeUser;
  }

  async deleteUser(userId: string, organizationId: string, requesterId: string): Promise<void> {
    const existingUser = await userModel.findById(userId);
    if (!existingUser || existingUser.organizationId !== organizationId) {
      throw new NotFoundError('User not found');
    }

    if (requesterId === userId) {
      throw new ForbiddenError('Admins cannot delete their own account');
    }

    await userModel.delete(userId);
  }
}

export const userService = new UserService();
