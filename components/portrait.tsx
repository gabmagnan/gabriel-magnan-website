import Image from 'next/image';
import portrait from '@/public/portrait.webp';

export function Portrait({ alt }: { alt: string }) {
  return (
    <Image
      preload
      alt={alt}
      className="size-28 flex-none rounded-full desk:size-49"
      sizes="(min-width: 900px) 196px, 112px"
      src={portrait}
    />
  );
}
