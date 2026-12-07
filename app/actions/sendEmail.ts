'use server';

import nodemailer from 'nodemailer';

export async function sendEmail(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const note = formData.get('note');
  const stripPath = formData.get('strip_path');
  const password = process.env.GMAIL_PASSWORD;
  const recipient = process.env.DOODLE_REQUEST_TO_EMAIL;

  if (
    typeof name !== 'string' ||
    name.trim().length === 0 ||
    name.length > 60 ||
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    typeof note !== 'string' ||
    note.length > 500 ||
    typeof stripPath !== 'string' ||
    !stripPath.endsWith('.jpg')
  ) {
    return { success: false, message: 'Invalid doodle request details.' };
  }

  if (!recipient || !password) {
    console.error('Email notification is missing Gmail SMTP configuration.');
    return { success: false, message: 'Email notification is not configured.' };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    auth: {
      user: recipient,
      pass: password,
    },
  });

  try {
    await transporter.sendMail({
      from: recipient,
      to: recipient,
      subject: 'New DoodleBooth doodle request',
      text: [
        'A new doodle request was submitted.',
        '',
        `Name: ${name.trim()}`,
        `Email: ${email}`,
        `Note: ${note.trim() || '(none provided)'}`,
        'Consent: yes',
        `Photo strip storage path: ${stripPath}`,
      ].join('\n'),
      replyTo: email,
    });
    return { success: true, message: 'Request sent successfully!' };
  } catch (error) {
    console.error('Could not send doodle request email.', error);
    return { success: false, message: 'Failed to send request.' };
  }
}