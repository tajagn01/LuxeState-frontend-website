import { Search, MapPin, Home, DollarSign } from 'lucide-react';

export function SearchBar() {
  return (
    <div className="glass-dark rounded-2xl p-2 shadow-2xl border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        {/* Location */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
          <MapPin className="w-5 h-5 text-[#10B981] transition-transform group-hover:scale-110" />
          <div className="flex-1">
            <div className="text-xs text-gray-400 mb-0.5">Location</div>
            <input 
              type="text" 
              placeholder="New York, NY"
              className="bg-transparent border-none outline-none text-white placeholder:text-gray-500 w-full"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
          <Home className="w-5 h-5 text-[#10B981] transition-transform group-hover:scale-110" />
          <div className="flex-1">
            <div className="text-xs text-gray-400 mb-0.5">Property Type</div>
            <select className="bg-transparent border-none outline-none text-white w-full cursor-pointer">
              <option value="all" className="bg-[#0F172A]">All Types</option>
              <option value="house" className="bg-[#0F172A]">House</option>
              <option value="apartment" className="bg-[#0F172A]">Apartment</option>
              <option value="villa" className="bg-[#0F172A]">Villa</option>
            </select>
          </div>
        </div>

        {/* Price Range */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
          <DollarSign className="w-5 h-5 text-[#10B981] transition-transform group-hover:scale-110" />
          <div className="flex-1">
            <div className="text-xs text-gray-400 mb-0.5">Price Range</div>
            <select className="bg-transparent border-none outline-none text-white w-full cursor-pointer">
              <option value="any" className="bg-[#0F172A]">Any Price</option>
              <option value="1" className="bg-[#0F172A]">$500k - $1M</option>
              <option value="2" className="bg-[#0F172A]">$1M - $2M</option>
              <option value="3" className="bg-[#0F172A]">$2M+</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button className="bg-[#10B981] hover:bg-[#059669] text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 group">
          <Search className="w-5 h-5 transition-transform group-hover:scale-110" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}
