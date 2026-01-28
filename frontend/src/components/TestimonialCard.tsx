import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image: string;
}

export function TestimonialCard({ quote, author, role, image }: TestimonialCardProps) {
  return (
    <div className="glass-dark rounded-3xl p-10 shadow-2xl transition-all duration-500 hover:shadow-emerald-500/20 group relative overflow-hidden">
      {/* Large Quote Mark */}
      <div className="absolute -top-4 -left-4 opacity-10 transition-all duration-500 group-hover:opacity-20">
        <Quote className="w-32 h-32 text-[#10B981]" />
      </div>
      
      <div className="relative space-y-6">
        {/* Quote */}
        <p className="text-gray-300 text-lg leading-relaxed italic">
          "{quote}"
        </p>
        
        {/* Author Info */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#10B981]/20 blur-lg" />
            <img 
              src={image} 
              alt={author}
              className="relative w-16 h-16 rounded-full object-cover border-2 border-white/20"
            />
          </div>
          <div>
            <h4 className="text-white font-semibold text-lg">{author}</h4>
            <p className="text-gray-400 text-sm">{role}</p>
          </div>
        </div>
      </div>
      
      {/* Accent Corner */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[#10B981]/10 to-transparent rounded-tl-full" />
    </div>
  );
}
