import { DownloadIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = { label: string; file: string; className?: string };

export function DownloadResume({ label, file, className }: Props) {
  return (
    <a
      download
      className={cn(
        'inline-flex min-h-13.5 items-center gap-2.75 rounded-full bg-paper pr-6 pl-5.25 font-bold text-ink transition-colors hover:bg-white focus-visible:outline-paper',
        className
      )}
      href={file}
    >
      <DownloadIcon aria-hidden className="size-4.75" strokeWidth={2.4} />
      {label}
      <small className="text-sm font-medium text-[#5b5e64]">PDF</small>
    </a>
  );
}
