"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const user_model_1 = require("../models/user.model");
const password_utils_1 = require("../utils/password.utils");
const errors_1 = require("../utils/errors");
class UserService {
    async getOrganizationUsers(organizationId) {
        return user_model_1.userModel.findByOrganization(organizationId);
    }
    async getAssignableUsers(organizationId) {
        const users = await user_model_1.userModel.findByOrganization(organizationId);
        return users.map((user) => ({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
        }));
    }
    async createUser(input, organizationId) {
        const existingUser = await user_model_1.userModel.findByEmail(input.email);
        if (existingUser) {
            throw new errors_1.ConflictError('Email already registered');
        }
        const password = await (0, password_utils_1.hashPassword)(input.password);
        const user = await user_model_1.userModel.create({
            ...input,
            password,
            organizationId,
        });
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
    async updateUser(userId, input, organizationId, requesterId) {
        const existingUser = await user_model_1.userModel.findById(userId);
        if (!existingUser || existingUser.organizationId !== organizationId) {
            throw new errors_1.NotFoundError('User not found');
        }
        if (requesterId === userId && input.role && input.role !== 'ADMIN') {
            throw new errors_1.ForbiddenError('Admins cannot change their own role');
        }
        const updated = await user_model_1.userModel.update(userId, input);
        if (!updated) {
            throw new errors_1.NotFoundError('User not found');
        }
        const { password: _password, ...safeUser } = updated;
        return safeUser;
    }
    async deleteUser(userId, organizationId, requesterId) {
        const existingUser = await user_model_1.userModel.findById(userId);
        if (!existingUser || existingUser.organizationId !== organizationId) {
            throw new errors_1.NotFoundError('User not found');
        }
        if (requesterId === userId) {
            throw new errors_1.ForbiddenError('Admins cannot delete their own account');
        }
        await user_model_1.userModel.delete(userId);
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
//# sourceMappingURL=user.service.js.map