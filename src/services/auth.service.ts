import { userModel } from '../models/user.model';
import { organizationModel } from '../models/organization.model';
import { refreshTokenModel } from '../models/refreshToken.model';
import { hashPassword, comparePassword } from '../utils/password.utils';
import {
  generateAccessToken, generateRefreshToken, verifyRefreshToken, getRefreshTokenExpiry
} from '../utils/jwt.utils';
import { ConflictError, UnauthorizedError } from '../utils/errors';
import { UserRole } from '../types';

export interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  organizationName: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    organizationId: string;
  };
}

export class AuthService {
  async register(input: RegisterInput): Promise<AuthTokens> {
    const existingUser = await userModel.findByEmail(input.email);
    if (existingUser) {
      throw new ConflictError('Email already registered');
    }

    const org = await organizationModel.create(input.organizationName);
    const organizationId = org.id;
    const role: UserRole = 'ADMIN';

    const hashedPassword = await hashPassword(input.password);
    const user = await userModel.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      password: hashedPassword,
      role,
      organizationId,
    });

    return this.generateTokensForUser(user);
  }

  async login(email: string, password: string): Promise<AuthTokens> {
    const user = await userModel.findByEmail(email);
    if (!user) throw new UnauthorizedError('Invalid email or password');

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedError('Invalid email or password');

    return this.generateTokensForUser(user);
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const payload = verifyRefreshToken(refreshToken);

    const storedToken = await refreshTokenModel.findByToken(refreshToken);
    if (!storedToken) throw new UnauthorizedError('Invalid or revoked refresh token');

    if (new Date() > new Date(storedToken.expiresAt)) {
      await refreshTokenModel.deleteByToken(refreshToken);
      throw new UnauthorizedError('Refresh token expired');
    }

    // Rotate refresh token
    await refreshTokenModel.deleteByToken(refreshToken);

    const user = await userModel.findById(payload.userId);
    if (!user) throw new UnauthorizedError('User not found');

    return this.generateTokensForUser(user);
  }

  async logout(refreshToken: string): Promise<void> {
    await refreshTokenModel.deleteByToken(refreshToken);
  }

  private async generateTokensForUser(user: {
    id: string;
    email: string;
    role: UserRole;
    organizationId: string;
    firstName: string;
    lastName: string;
  }): Promise<AuthTokens> {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
    };

    const accessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);
    const expiresAt = getRefreshTokenExpiry();

    await refreshTokenModel.create(newRefreshToken, user.id, expiresAt);

    return {
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
      },
    };
  }
}

export const authService = new AuthService();
