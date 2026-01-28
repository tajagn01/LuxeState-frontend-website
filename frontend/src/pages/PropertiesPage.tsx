import { motion } from 'framer-motion';
import { Building2, MapPin, Bed, Bath, Maximize, Heart, Share2, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function PropertiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const properties = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?w=800",
      price: "$3.2M",
      title: "Modern Penthouse Suite",
      location: "Manhattan, New York",
      beds: 4,
      baths: 3,
      sqft: "3,200 sqft",
      type: "penthouse"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1757264119016-7e6b568b810d?w=800",
      price: "$5.8M",
      title: "Oceanfront Villa",
      location: "Malibu, California",
      beds: 6,
      baths: 5,
      sqft: "6,500 sqft",
      type: "villa"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1625579002297-aeebbf69de89?w=800",
      price: "$2.4M",
      title: "Contemporary Residence",
      location: "Miami Beach, Florida",
      beds: 5,
      baths: 4,
      sqft: "4,100 sqft",
      type: "apartment"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1627141234469-24711efb373c?w=800",
      price: "$4.6M",
      title: "Architectural Masterpiece",
      location: "Beverly Hills, CA",
      beds: 5,
      baths: 6,
      sqft: "5,800 sqft",
      type: "villa"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1706808849802-8f876ade0d1f?w=800",
      price: "$2.85M",
      title: "Luxury Estate",
      location: "Beverly Hills, Los Angeles",
      beds: 5,
      baths: 4,
      sqft: "4,800 sqft",
      type: "villa"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1568115286680-d203e08a8be6?w=800",
      price: "$12.5M",
      title: "Sky Penthouse",
      location: "Manhattan, New York",
      beds: 8,
      baths: 7,
      sqft: "9,200 sqft",
      type: "penthouse"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Properties' },
    { id: 'penthouse', name: 'Penthouses' },
    { id: 'villa', name: 'Villas' },
    { id: 'apartment', name: 'Apartments' }
  ];

  const filteredProperties = selectedCategory === 'all' 
    ? properties 
    : properties.filter(p => p.type === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0F172A]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur-lg border-b border-white/10 px-8 py-6">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Building2 className="w-8 h-8 text-[#10B981]" />
            <span className="text-white text-xl font-semibold tracking-tight">LuxeState</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/properties" className="text-[#10B981] border-b-2 border-[#10B981] pb-1">Properties</Link>
            <Link to="/agents" className="text-white/80 hover:text-white transition-colors">Agents</Link>
            <Link to="/about" className="text-white/80 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link>
          </div>
          
          <button className="bg-[#10B981] hover:bg-[#059669] text-white px-6 py-2.5 rounded-lg transition-all duration-300">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1600px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6 mb-16"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Discover Your Dream Home</span>
            </div>
            <h1 
              className="text-white text-7xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Luxury Properties
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Explore our curated collection of exceptional properties in the world's most prestigious locations.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="glass-dark rounded-2xl p-6 flex gap-4">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl">
                <Search className="w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by location or property name..."
                  className="bg-transparent text-white w-full outline-none placeholder:text-gray-400"
                />
              </div>
              <button className="bg-[#10B981] hover:bg-[#059669] text-white px-8 py-3 rounded-xl flex items-center gap-2 transition-all">
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#10B981] text-white'
                    : 'glass-dark text-white/80 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-dark rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="w-10 h-10 glass-dark rounded-full flex items-center justify-center hover:bg-[#10B981] transition-all">
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-10 h-10 glass-dark rounded-full flex items-center justify-center hover:bg-[#10B981] transition-all">
                      <Share2 className="w-5 h-5 text-white" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-[#10B981] px-4 py-2 rounded-full">
                    <span className="text-white font-semibold text-sm">Featured</span>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-white text-xl font-semibold mb-2">{property.title}</h3>
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin className="w-4 h-4 text-[#10B981]" />
                        <span className="text-sm">{property.location}</span>
                      </div>
                    </div>
                    <div className="text-[#10B981] text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {property.price}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Bed className="w-5 h-5 text-[#10B981]" />
                      <span className="text-sm">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Bath className="w-5 h-5 text-[#10B981]" />
                      <span className="text-sm">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Maximize className="w-5 h-5 text-[#10B981]" />
                      <span className="text-sm">{property.sqft}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
