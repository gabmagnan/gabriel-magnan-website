'use client';

import { useActionState } from 'react';
import { sendMessage, type ContactState } from '@/app/contact/actions';
import { type Content } from '@/content/types';
import { limits, type ContactField } from '@/lib/contact';
import { cn } from '@/lib/utils';

const initial: ContactState = {
  status: 'idle',
  invalid: [],
  values: { name: '', email: '', message: '' },
};

const field =
  'mt-2 block w-full rounded-xl border-[1.5px] border-[#70747c] bg-[#1c1e21] px-4 py-3 text-paper focus-visible:border-paper focus-visible:outline-offset-0 aria-invalid:border-error';

export function ContactForm({ text }: { text: Content['contact'] }) {
  const [state, action, pending] = useActionState(sendMessage, initial);

  const props = (name: ContactField) => {
    const invalid = state.invalid.includes(name);
    return {
      id: name,
      name,
      required: true,
      maxLength: limits[name],
      defaultValue: state.values[name],
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? `${name}-error` : undefined,
    };
  };

  const error = (name: ContactField) =>
    state.invalid.includes(name) && (
      <p className="mt-2 text-base text-error" id={`${name}-error`}>
        {text.errors[name]}
      </p>
    );

  return (
    <form noValidate action={action} className="space-y-6">
      <div>
        <label className="font-bold" htmlFor="name">
          {text.name}
        </label>
        <input
          {...props('name')}
          autoComplete="name"
          className={field}
          type="text"
        />
        {error('name')}
      </div>
      <div>
        <label className="font-bold" htmlFor="email">
          {text.email}
        </label>
        <input
          {...props('email')}
          autoComplete="email"
          className={field}
          type="email"
        />
        {error('email')}
      </div>
      <div>
        <label className="font-bold" htmlFor="message">
          {text.message}
        </label>
        <textarea {...props('message')} className={field} rows={7} />
        {error('message')}
      </div>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input autoComplete="off" name="website" tabIndex={-1} type="text" />
        </label>
      </div>
      <button
        className="min-h-13.5 cursor-pointer rounded-full bg-paper px-7 font-bold text-ink transition-colors hover:bg-white focus-visible:outline-paper disabled:cursor-default disabled:opacity-70"
        disabled={pending}
        type="submit"
      >
        {pending ? text.sending : text.send}
      </button>
      <p
        aria-live="polite"
        className={cn('font-bold', state.status === 'failed' && 'text-error')}
      >
        {state.status === 'sent' && text.sent}
        {state.status === 'failed' && text.failed}
      </p>
    </form>
  );
}
