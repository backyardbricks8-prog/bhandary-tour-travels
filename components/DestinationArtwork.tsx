import Image from 'next/image';
import { Compass } from 'lucide-react';

interface DestinationArtworkProps {
  src: string | null;
  alt: string;
  title: string;
  priority?: boolean;
  className?: string;
  imagePosition?: string;
}

export function DestinationArtwork({
  src,
  alt,
  title,
  priority = false,
  className = '',
  imagePosition = 'object-center',
}: DestinationArtworkProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#101820] to-[#111111] ${className}`}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
          <Compass className="w-8 h-8 text-[#D6B77A] mb-3" aria-hidden="true" />
          <span className="font-serif text-xl font-semibold tracking-tight">{title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#101820] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        referrerPolicy="no-referrer"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.05]`}
      />
    </div>
  );
}
