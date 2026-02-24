import React, { useState, useEffect } from 'react';
import { taskService } from '../services/api';
import TaskCard from '../components/TaskCard';
import { Archive } from 'lucide-react';

export default function History() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchHistoryTasks();
    }, []);

    const fetchHistoryTasks = async () => {
        try {
            setLoading(true);
            const data = await taskService.getHistoryTasks();
            setTasks(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch task history.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to permanently delete this task from history?')) {
            try {
                await taskService.deleteTask(id);
                fetchHistoryTasks();
            } catch (err) {
                setError('Failed to delete task.');
                console.error(err);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">Task History</h1>
                <p className="text-gray-500 mt-1">Review your completed and expired tasks</p>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
                    <p>{error}</p>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                    <Archive className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No task history</h3>
                    <p className="mt-1 text-sm text-gray-500">Tasks will appear here once they expire or are marked completed.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onDelete={handleDeleteTask}
                        // Edit is disabled for history tasks in this simple implementation
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
