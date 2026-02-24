import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendReminderEmail = async (toEmail, task, reminderType) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !toEmail) {
        console.log('Email credentials or recipient not configured, skipping email send.');
        return;
    }

    const timeLabel = reminderType === '1hour' ? '1 hour' : '30 minutes';
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: toEmail,
        subject: `Reminder: Task "${task.title}" is due in ${timeLabel}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #3b82f6;">Task Reminder</h2>
        <p>Your task <strong>${task.title}</strong> is scheduled for:</p>
        <p><strong>Date:</strong> ${new Date(task.scheduledTime).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${new Date(task.scheduledTime).toLocaleTimeString()}</p>
        ${task.description ? `<p><strong>Description:</strong> ${task.description}</p>` : ''}
        <br/>
        <p>This is an automated reminder sent ${timeLabel} before the task is due.</p>
      </div>
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Reminder (${reminderType}) sent for task ID: ${task._id}`);
    } catch (error) {
        console.error(`Error sending ${reminderType} reminder for task ${task._id}:`, error);
    }
};
