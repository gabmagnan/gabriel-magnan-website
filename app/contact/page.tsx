import { ContactForm } from '@/app/contact/contact-form';
import { en } from '@/content/en';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ ...en.meta.contact, path: '/contact' });

export default function Contact() {
  return (
    <div className="grid gap-10 pt-8 pb-18 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-15 desk:pt-14 desk:pb-24">
      <div>
        <h1 className="text-[clamp(46px,5.4vw,78px)] leading-none tracking-[-.03em]">
          {en.contact.title}
        </h1>
        <p className="mt-6 max-w-[22em] text-[21px] leading-[1.55] text-mute">
          {en.contact.text}
        </p>
      </div>
      <ContactForm text={en.contact} />
    </div>
  );
}
