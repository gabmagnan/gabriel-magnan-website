import Image from 'next/image';
import { type ShotId } from '@/content/types';

type Props = { image: ShotId; alt: string };

// A phone frame around an app screenshot.
export function Device({ image, alt }: Props) {
  return (
    <div className="turn relative aspect-[1/2.1] min-w-0 flex-[0_1_190px] overflow-hidden rounded-[30px] border-[5.5px] border-[#08090a] bg-[#08090a] shadow-[0_0_0_1px_#3b3e43,0_22px_36px_-16px_rgba(0,0,0,.5)]">
      <Image
        fill
        alt={alt}
        className="object-cover object-top"
        sizes="190px"
        src={`/work/${image}.webp`}
      />
    </div>
  );
}
