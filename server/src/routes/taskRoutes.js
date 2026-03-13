import { Router } from 'express';
import { createTask, deleteTask, getTasks, markCompleted, updateTask } from '../controllers/taskController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.patch('/:id/complete', markCompleted);
router.delete('/:id', authorizeRoles('admin', 'manager'), deleteTask);

export default router;
