import { ArrowUpRight } from 'lucide-react';

interface CategoryCardProps {
  image: string;
  title: string;
  count: string;
  offset?: boolean;
}

export function CategoryCard({ image, title, count, offset }: CategoryCardProps) {
  return (
    <div className={`group relative cursor-pointer ${offset ? 'mt-12' : ''}`}>
      <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-emerald-500/30 hover:-translate-y-3">
        {/* Image */}
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-transparent opacity-90" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h3 
                className="text-4xl font-bold text-white transition-colors duration-300 group-hover:text-[#10B981]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {title}
              </h3>
              <p className="text-gray-300 text-sm">{count} Properties Available</p>
            </div>
            
            <div className="w-14 h-14 rounded-full glass-dark flex items-center justify-center transition-all duration-300 group-hover:bg-[#10B981] group-hover:rotate-45">
              <ArrowUpRight className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        {/* Accent Line */}
        <div className="absolute top-0 left-0 w-0 h-1 bg-[#10B981] transition-all duration-500 group-hover:w-full" />
      </div>
    </div>
  );
}
