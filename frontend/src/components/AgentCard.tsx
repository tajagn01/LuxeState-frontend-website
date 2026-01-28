import { Star, Award, Home, Phone } from 'lucide-react';

interface AgentCardProps {
  name: string;
  image: string;
  role: string;
  rating: number;
  experience: string;
  propertiesSold: number;
}

export function AgentCard({ 
  name, 
  image, 
  role, 
  rating, 
  experience, 
  propertiesSold 
}: AgentCardProps) {
  return (
    <div className="glass-dark rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:shadow-emerald-500/20 hover:-translate-y-2 group">
      {/* Agent Photo */}
      <div className="relative w-32 h-32 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40" />
        <img 
          src={image} 
          alt={name}
          className="relative w-full h-full rounded-full object-cover border-4 border-white/10 transition-all duration-500 group-hover:border-[#10B981]/50"
        />
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#10B981] rounded-full flex items-center justify-center shadow-lg">
          <Award className="w-5 h-5 text-white" />
        </div>
      </div>
      
      {/* Agent Info */}
      <div className="text-center space-y-2 mb-6">
        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
          {name}
        </h3>
        <p className="text-gray-400 text-sm">{role}</p>
        
        {/* Rating */}
        <div className="flex items-center justify-center gap-1 pt-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i}
              className={`w-4 h-4 ${i < rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-600'}`}
            />
          ))}
          <span className="text-white ml-2 text-sm">{rating}.0</span>
        </div>
      </div>
      
      {/* Stats */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between py-3 border-t border-white/10">
          <span className="text-gray-400 text-sm">Experience</span>
          <span className="text-white font-semibold">{experience}</span>
        </div>
        <div className="flex items-center justify-between py-3 border-t border-white/10">
          <span className="text-gray-400 text-sm flex items-center gap-2">
            <Home className="w-4 h-4" />
            Properties Sold
          </span>
          <span className="text-white font-semibold">{propertiesSold}+</span>
        </div>
      </div>
      
      {/* Contact Button */}
      <button className="w-full bg-[#10B981]/10 hover:bg-[#10B981] text-[#10B981] hover:text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 border border-[#10B981]/30">
        <Phone className="w-4 h-4" />
        <span>Contact Agent</span>
      </button>
    </div>
  );
}
