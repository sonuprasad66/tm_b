import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema, updateUserSchema, userIdSchema } from '../validations/user.validation';

const router = Router();

router.use(authenticate);

router.get('/assignable', authorize('ADMIN', 'MANAGER'), userController.getAssignable.bind(userController));

router.get('/', authorize('ADMIN'), userController.getAll.bind(userController));
router.post('/', authorize('ADMIN'), validate(createUserSchema), userController.create.bind(userController));
router.put('/:id', authorize('ADMIN'), validate(updateUserSchema), userController.update.bind(userController));
router.delete('/:id', authorize('ADMIN'), validate(userIdSchema), userController.delete.bind(userController));

export default router;
