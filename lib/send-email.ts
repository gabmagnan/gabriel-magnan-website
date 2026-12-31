import { createTransport } from 'nodemailer';
import { type ContactMessage } from '@/lib/contact';

export async function sendEmail({ name, email, message }: ContactMessage) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_PASS;
  if (!user || !pass) throw new Error('GMAIL_USER or GMAIL_PASS is not set');

  await createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
    from: { name: 'gabrielmagnan.com', address: user },
    to: user,
    replyTo: { name, address: email },
    subject: `[gabrielmagnan.com] Message from ${name}`,
    text: `${message}\n\n${name}\n${email}`,
  });
}
