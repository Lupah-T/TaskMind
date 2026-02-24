import React from 'react';
import { format, isPast, differenceInMinutes } from 'date-fns';
import { Calendar, Clock, Edit2, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

export default function TaskCard({ task, onEdit, onDelete }) {
    const scheduledDate = new Date(task.scheduledTime);
    const isExpired = isPast(scheduledDate) && task.status === 'active';
    const minsUntilDue = differenceInMinutes(scheduledDate, new Date());

    let statusColor = 'bg-blue-100 text-blue-800';
    let StatusIcon = null;

    if (task.status === 'completed') {
        statusColor = 'bg-green-100 text-green-800';
        StatusIcon = CheckCircle;
    } else if (task.status === 'expired' || isExpired) {
        statusColor = 'bg-red-100 text-red-800';
        StatusIcon = AlertCircle;
    } else if (minsUntilDue <= 60 && minsUntilDue > 0) {
        statusColor = 'bg-orange-100 text-orange-800';
        StatusIcon = AlertCircle;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 transition-all hover:shadow-md h-full flex flex-col">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {task.title}
                </h3>
                <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ml-2', statusColor)}>
                    {StatusIcon && <StatusIcon className="w-3 h-3 mr-1" />}
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    {task.status === 'active' && minsUntilDue <= 60 && minsUntilDue > 0 && ' (Due Soon)'}
                </span>
            </div>

            {task.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                    {task.description}
                </p>
            )}

            <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                <div className="flex flex-col space-y-1 text-xs text-gray-500">
                    <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                        {format(scheduledDate, 'MMM d, yyyy')}
                    </div>
                    <div className="flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1.5" />
                        {format(scheduledDate, 'h:mm a')}
                    </div>
                </div>

                {task.status === 'active' && (
                    <div className="flex space-x-2">
                        {onEdit && (
                            <button
                                onClick={() => onEdit(task)}
                                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Edit Task"
                            >
                                <Edit2 className="w-4 h-4" />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                onClick={() => onDelete(task._id)}
                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete Task"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
