import { Bed, Bath, Square } from 'lucide-react';

interface PropertyCardProps {
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  address: string;
  image: string;
}

export function PropertyCard({ price, beds, baths, sqft, address, image }: PropertyCardProps) {
  return (
    <div className="glass-dark rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-emerald-500/20 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={address}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 right-4 bg-[#10B981] text-white px-4 py-1.5 rounded-full text-sm tracking-wide">
          Featured
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{price}</span>
            <span className="text-[#D4AF37] text-sm">USD</span>
          </div>
          <p className="text-gray-300 text-sm">{address}</p>
        </div>
        
        <div className="flex items-center gap-6 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-gray-300">
            <Bed className="w-5 h-5 text-[#10B981]" />
            <span className="text-sm">{beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Bath className="w-5 h-5 text-[#10B981]" />
            <span className="text-sm">{baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Square className="w-5 h-5 text-[#10B981]" />
            <span className="text-sm">{sqft}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
