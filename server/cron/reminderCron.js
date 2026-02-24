import cron from 'node-cron';
import Task from '../models/Task.js';
import { sendReminderEmail } from '../utils/emailService.js';
import dotenv from 'dotenv';

dotenv.config();

export const startCronJob = () => {
    // Run every 1 minute
    cron.schedule('* * * * *', async () => {
        try {
            // console.log('Running task reminder cron job...');
            const now = new Date();

            const activeTasks = await Task.find({ status: 'active' });

            for (const task of activeTasks) {
                const timeDiffMs = task.scheduledTime.getTime() - now.getTime();
                const timeDiffMinutes = Math.floor(timeDiffMs / (1000 * 60));

                // 1 Hour Reminder (<= 60 minutes and > 30 minutes)
                if (timeDiffMinutes <= 60 && timeDiffMinutes > 30 && !task.reminderOneSent) {
                    await sendReminderEmail(process.env.EMAIL_USER, task, '1hour');
                    task.reminderOneSent = true;
                    await task.save();
                }

                // 30 Minute Reminder (<= 30 minutes and >= 0 minutes)
                if (timeDiffMinutes <= 30 && timeDiffMinutes >= 0 && !task.reminderTwoSent) {
                    await sendReminderEmail(process.env.EMAIL_USER, task, '30minutes');
                    task.reminderTwoSent = true;
                    await task.save();
                }

                // Expiration Check (time has passed)
                if (timeDiffMinutes < 0) {
                    task.status = 'expired';
                    await task.save();
                    console.log(`Task ${task._id} marked as expired.`);
                }
            }
        } catch (error) {
            console.error('Error running cron job:', error);
        }
    });
};
