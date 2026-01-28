import { MapPin, ArrowRight, Heart } from 'lucide-react';

interface FeaturedPropertyCardProps {
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
}

export function FeaturedPropertyCard({ 
  image, 
  price, 
  title, 
  location, 
  beds, 
  baths, 
  sqft 
}: FeaturedPropertyCardProps) {
  return (
    <div className="group relative flex-shrink-0 w-[420px] cursor-pointer">
      <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-emerald-500/30 hover:-translate-y-2">
        {/* Image */}
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-transparent opacity-80" />
        
        {/* Floating Price Tag */}
        <div className="absolute top-6 right-6 bg-[#10B981] text-white px-6 py-3 rounded-2xl shadow-xl transition-all duration-300 group-hover:scale-110">
          <div className="text-2xl font-bold">{price}</div>
        </div>
        
        {/* Favorite Button */}
        <button className="absolute top-6 left-6 w-12 h-12 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/20">
          <Heart className="w-5 h-5 text-white" />
        </button>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              {title}
            </h3>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{location}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 pt-4 border-t border-white/20">
            <span className="text-white/80 text-sm">{beds} Beds</span>
            <span className="text-white/20">•</span>
            <span className="text-white/80 text-sm">{baths} Baths</span>
            <span className="text-white/20">•</span>
            <span className="text-white/80 text-sm">{sqft}</span>
          </div>
          
          <button className="w-full mt-4 glass-dark text-white py-3 rounded-xl flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
