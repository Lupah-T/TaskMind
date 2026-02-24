import Task from '../models/Task.js';

// Create Task
export const createTask = async (req, res) => {
    try {
        const { title, description, scheduledTime } = req.body;

        if (!title || !scheduledTime) {
            return res.status(400).json({ message: 'Title and scheduledTime are required.' });
        }

        const newTask = new Task({
            title,
            description,
            scheduledTime,
        });

        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get Active Tasks
export const getActiveTasks = async (req, res) => {
    try {
        const activeTasks = await Task.find({ status: 'active' }).sort({ scheduledTime: 1 });
        res.status(200).json(activeTasks);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get History Tasks (Completed or Expired)
export const getHistoryTasks = async (req, res) => {
    try {
        const historyTasks = await Task.find({ status: { $in: ['completed', 'expired'] } }).sort({ scheduledTime: -1 });
        res.status(200).json(historyTasks);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Update Task
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, scheduledTime, status } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { title, description, scheduledTime, status },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Delete Task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
