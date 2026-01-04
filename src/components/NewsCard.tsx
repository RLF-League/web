// src/components/NewsCard.tsx
import Image from 'next/image';

interface NewsCardProps {
  tag: string;
  title: string;
  image?: string;
  isMain?: boolean;
}

export default function NewsCard({ tag, title, image, isMain }: NewsCardProps) {
  if (isMain) {
    return (
      <div className="relative group overflow-hidden rounded-bl-[30px] rounded-tr-[30px] cursor-pointer h-[500px]">
        <Image 
          src={image || "https://images.unsplash.com/photo-1533130061792-64b345e4a833?q=80&w=2070"} 
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
        <div className="absolute bottom-0 p-8">
          <span className="bg-[#e10600] text-[10px] font-bold px-2 py-1 uppercase italic mb-4 inline-block">
            {tag}
          </span>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter leading-none">
            {title}
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-[#1f1f27] hover:bg-[#2b2b35] transition-all rounded-r-lg overflow-hidden border-l-4 border-transparent hover:border-[#e10600] h-28 group cursor-pointer">
      <div className="relative w-32 shrink-0">
        <Image src={image || "https://images.unsplash.com/photo-1500021804447-2ca2eaaaabeb?q=80&w=400"} alt={title} fill className="object-cover" />
      </div>
      <div className="p-3 flex flex-col justify-center">
        <span className="text-[#e10600] text-[10px] font-bold uppercase italic">{tag}</span>
        <h3 className="font-bold text-sm leading-tight uppercase italic group-hover:text-white transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
}