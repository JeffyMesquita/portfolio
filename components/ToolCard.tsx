import Image from 'next/image';
import Link from 'next/link';

interface ToolCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export function ToolCard({ title, description, image, link }: ToolCardProps) {
  return (
    <Link href={link} target="_blank" rel="noopener noreferrer">
      <div className="group flex h-24 items-center gap-4 rounded-lg border border-transparent bg-gray-800/50 p-4 transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-blue-500/30 hover:bg-gray-800/70 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <div className="relative h-12 w-12 overflow-hidden rounded-lg">
          <Image src={image} alt={title} fill className="object-contain p-1" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-white group-hover:text-blue-400">
            {title}
          </h3>
          <p className="text-sm text-gray-400">{description}</p>
        </div>
      </div>
    </Link>
  );
}
