"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const user_service_1 = require("../services/user.service");
const response_utils_1 = require("../utils/response.utils");
class UserController {
    async getAll(req, res, next) {
        try {
            const users = await user_service_1.userService.getOrganizationUsers(req.user.organizationId);
            (0, response_utils_1.sendSuccess)(res, users);
        }
        catch (error) {
            next(error);
        }
    }
    async getAssignable(req, res, next) {
        try {
            const users = await user_service_1.userService.getAssignableUsers(req.user.organizationId);
            (0, response_utils_1.sendSuccess)(res, users);
        }
        catch (error) {
            next(error);
        }
    }
    async create(req, res, next) {
        try {
            const user = await user_service_1.userService.createUser(req.body, req.user.organizationId);
            (0, response_utils_1.sendCreated)(res, user, 'User created successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const user = await user_service_1.userService.updateUser(req.params.id, req.body, req.user.organizationId, req.user.userId);
            (0, response_utils_1.sendSuccess)(res, user, 'User updated successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await user_service_1.userService.deleteUser(req.params.id, req.user.organizationId, req.user.userId);
            (0, response_utils_1.sendSuccess)(res, null, 'User deleted successfully');
        }
        catch (error) {
            next(error);
        }
    }
}
exports.UserController = UserController;
exports.userController = new UserController();
//# sourceMappingURL=user.controller.js.map