'use server';

import { contactSchema, type ContactField } from '@/lib/contact';
import { sendEmail } from '@/lib/send-email';

export type ContactState = {
  status: 'idle' | 'invalid' | 'sent' | 'failed';
  invalid: ContactField[];
  values: Record<ContactField, string>;
};

const read = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === 'string' ? value : '';
};

export async function sendMessage(
  _previous: ContactState,
  form: FormData
): Promise<ContactState> {
  const values = {
    name: read(form, 'name'),
    email: read(form, 'email'),
    message: read(form, 'message'),
  };
  const empty = { name: '', email: '', message: '' };

  // Hidden field that only bots fill in: pretend it worked and send nothing.
  if (read(form, 'website')) {
    return { status: 'sent', invalid: [], values: empty };
  }

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    const invalid = result.error.issues.map(
      (issue) => issue.path[0] as ContactField
    );
    return { status: 'invalid', invalid: [...new Set(invalid)], values };
  }

  try {
    await sendEmail(result.data);
    return { status: 'sent', invalid: [], values: empty };
  } catch (error) {
    console.error('Contact form:', error);
    return { status: 'failed', invalid: [], values };
  }
}
