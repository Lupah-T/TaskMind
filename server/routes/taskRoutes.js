import express from 'express';
import {
    createTask,
    getActiveTasks,
    getHistoryTasks,
    updateTask,
    deleteTask,
} from '../controllers/taskController.js';

const router = express.Router();

router.post('/', createTask);
router.get('/', getActiveTasks);
router.get('/history', getHistoryTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
