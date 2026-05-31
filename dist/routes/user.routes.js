"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const authorize_middleware_1 = require("../middlewares/authorize.middleware");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const user_validation_1 = require("../validations/user.validation");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/assignable', (0, authorize_middleware_1.authorize)('ADMIN', 'MANAGER'), user_controller_1.userController.getAssignable.bind(user_controller_1.userController));
router.get('/', (0, authorize_middleware_1.authorize)('ADMIN'), user_controller_1.userController.getAll.bind(user_controller_1.userController));
router.post('/', (0, authorize_middleware_1.authorize)('ADMIN'), (0, validate_middleware_1.validate)(user_validation_1.createUserSchema), user_controller_1.userController.create.bind(user_controller_1.userController));
router.put('/:id', (0, authorize_middleware_1.authorize)('ADMIN'), (0, validate_middleware_1.validate)(user_validation_1.updateUserSchema), user_controller_1.userController.update.bind(user_controller_1.userController));
router.delete('/:id', (0, authorize_middleware_1.authorize)('ADMIN'), (0, validate_middleware_1.validate)(user_validation_1.userIdSchema), user_controller_1.userController.delete.bind(user_controller_1.userController));
exports.default = router;
//# sourceMappingURL=user.routes.js.map