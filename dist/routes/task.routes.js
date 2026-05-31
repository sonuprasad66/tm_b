"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const task_controller_1 = require("../controllers/task.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const authorize_middleware_1 = require("../middlewares/authorize.middleware");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const task_validation_1 = require("../validations/task.validation");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.post('/', (0, authorize_middleware_1.authorize)('ADMIN', 'MANAGER'), (0, validate_middleware_1.validate)(task_validation_1.createTaskSchema), task_controller_1.taskController.create);
router.get('/', (0, validate_middleware_1.validate)(task_validation_1.taskQuerySchema), task_controller_1.taskController.getAll);
router.get('/:id', (0, validate_middleware_1.validate)(task_validation_1.taskIdSchema), task_controller_1.taskController.getById.bind(task_controller_1.taskController));
router.put('/:id', (0, authorize_middleware_1.authorize)('ADMIN', 'MANAGER'), (0, validate_middleware_1.validate)(task_validation_1.updateTaskSchema), task_controller_1.taskController.update.bind(task_controller_1.taskController));
router.patch('/:id/status', (0, validate_middleware_1.validate)(task_validation_1.updateTaskStatusSchema), task_controller_1.taskController.updateStatus.bind(task_controller_1.taskController));
router.delete('/:id', (0, authorize_middleware_1.authorize)('ADMIN', 'MANAGER'), (0, validate_middleware_1.validate)(task_validation_1.taskIdSchema), task_controller_1.taskController.delete.bind(task_controller_1.taskController));
exports.default = router;
//# sourceMappingURL=task.routes.js.map