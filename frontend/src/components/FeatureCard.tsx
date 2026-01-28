import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group">
      {/* Icon Container */}
      <div className="glass-dark rounded-2xl w-20 h-20 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:shadow-emerald-500/30 shadow-xl">
        <Icon className="w-10 h-10 text-[#10B981] transition-transform duration-500 group-hover:rotate-12" />
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        <h3 
          className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#10B981]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
      
      {/* Decorative Line */}
      <div className="mt-6 w-0 h-0.5 bg-gradient-to-r from-[#10B981] to-transparent transition-all duration-500 group-hover:w-20" />
    </div>
  );
}
