"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const user_model_1 = require("../models/user.model");
const organization_model_1 = require("../models/organization.model");
const refreshToken_model_1 = require("../models/refreshToken.model");
const password_utils_1 = require("../utils/password.utils");
const jwt_utils_1 = require("../utils/jwt.utils");
const errors_1 = require("../utils/errors");
class AuthService {
    async register(input) {
        const existingUser = await user_model_1.userModel.findByEmail(input.email);
        if (existingUser) {
            throw new errors_1.ConflictError('Email already registered');
        }
        const org = await organization_model_1.organizationModel.create(input.organizationName);
        const organizationId = org.id;
        const role = 'ADMIN';
        const hashedPassword = await (0, password_utils_1.hashPassword)(input.password);
        const user = await user_model_1.userModel.create({
            firstName: input.firstName,
            lastName: input.lastName,
            email: input.email,
            password: hashedPassword,
            role,
            organizationId,
        });
        return this.generateTokensForUser(user);
    }
    async login(email, password) {
        const user = await user_model_1.userModel.findByEmail(email);
        if (!user)
            throw new errors_1.UnauthorizedError('Invalid email or password');
        const isPasswordValid = await (0, password_utils_1.comparePassword)(password, user.password);
        if (!isPasswordValid)
            throw new errors_1.UnauthorizedError('Invalid email or password');
        return this.generateTokensForUser(user);
    }
    async refresh(refreshToken) {
        const payload = (0, jwt_utils_1.verifyRefreshToken)(refreshToken);
        const storedToken = await refreshToken_model_1.refreshTokenModel.findByToken(refreshToken);
        if (!storedToken)
            throw new errors_1.UnauthorizedError('Invalid or revoked refresh token');
        if (new Date() > new Date(storedToken.expiresAt)) {
            await refreshToken_model_1.refreshTokenModel.deleteByToken(refreshToken);
            throw new errors_1.UnauthorizedError('Refresh token expired');
        }
        await refreshToken_model_1.refreshTokenModel.deleteByToken(refreshToken);
        const user = await user_model_1.userModel.findById(payload.userId);
        if (!user)
            throw new errors_1.UnauthorizedError('User not found');
        return this.generateTokensForUser(user);
    }
    async logout(refreshToken) {
        await refreshToken_model_1.refreshTokenModel.deleteByToken(refreshToken);
    }
    async generateTokensForUser(user) {
        const payload = {
            userId: user.id,
            email: user.email,
            role: user.role,
            organizationId: user.organizationId,
        };
        const accessToken = (0, jwt_utils_1.generateAccessToken)(payload);
        const newRefreshToken = (0, jwt_utils_1.generateRefreshToken)(payload);
        const expiresAt = (0, jwt_utils_1.getRefreshTokenExpiry)();
        await refreshToken_model_1.refreshTokenModel.create(newRefreshToken, user.id, expiresAt);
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
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map