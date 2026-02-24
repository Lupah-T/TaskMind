import React, { useState, useEffect } from 'react';
import { taskService } from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import { Plus, Inbox } from 'lucide-react';

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await taskService.getActiveTasks();
            setTasks(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch active tasks. Ensure backend is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            await taskService.createTask(taskData);
            setShowForm(false);
            fetchTasks();
        } catch (err) {
            setError('Failed to create task.');
            console.error(err);
        }
    };

    const handleUpdateTask = async (taskData) => {
        try {
            await taskService.updateTask(taskData._id, taskData);
            setEditingTask(null);
            fetchTasks();
        } catch (err) {
            setError('Failed to update task.');
            console.error(err);
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id);
                fetchTasks();
            } catch (err) {
                setError('Failed to delete task.');
                console.error(err);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Active Tasks</h1>
                    <p className="text-gray-500 mt-1">Manage your upcoming reminders</p>
                </div>
                {!showForm && !editingTask && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Add Task
                    </button>
                )}
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center">
                    <p>{error}</p>
                </div>
            )}

            {showForm && (
                <TaskForm
                    onSubmit={handleCreateTask}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {editingTask && (
                <TaskForm
                    initialData={editingTask}
                    onSubmit={handleUpdateTask}
                    onCancel={() => setEditingTask(null)}
                />
            )}

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : tasks.length === 0 && !showForm && !editingTask ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                    <Inbox className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No active tasks</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by creating a new task reminder.</p>
                    <div className="mt-6">
                        <button
                            onClick={() => setShowForm(true)}
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <Plus className="w-5 h-5 mr-2 -ml-1" />
                            New Task
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={setEditingTask}
                            onDelete={handleDeleteTask}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
