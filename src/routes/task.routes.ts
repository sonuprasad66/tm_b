import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createTaskSchema, updateTaskSchema, updateTaskStatusSchema,
  taskQuerySchema, taskIdSchema
} from '../validations/task.validation';

const router = Router();

router.use(authenticate);

router.post('/', authorize('ADMIN', 'MANAGER'), validate(createTaskSchema), taskController.create);


router.get('/', validate(taskQuerySchema), taskController.getAll);

router.get(
  '/:id',
  validate(taskIdSchema),
  taskController.getById.bind(taskController)
);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     tags: [Tasks]
 *     summary: Update task
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put(
  '/:id',
  authorize('ADMIN', 'MANAGER'),
  validate(updateTaskSchema),
  taskController.update.bind(taskController)
);

/**
 * @swagger
 * /api/tasks/{id}/status:
 *   patch:
 *     tags: [Tasks]
 *     summary: Update task status
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [TODO, IN_PROGRESS, IN_REVIEW, DONE, BLOCKED]
 *     responses:
 *       200:
 *         description: Task status updated
 */
router.patch(
  '/:id/status',
  validate(updateTaskStatusSchema),
  taskController.updateStatus.bind(taskController)
);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete task
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 *       403:
 *         description: Forbidden
 */
router.delete(
  '/:id',
  authorize('ADMIN', 'MANAGER'),
  validate(taskIdSchema),
  taskController.delete.bind(taskController)
);

export default router;
