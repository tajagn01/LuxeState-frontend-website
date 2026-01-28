import { ArrowRight, Play, Award, Users, Building2, Shield, Key, TrendingUp, Clock, ChevronLeft, ChevronRight, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { StatCard } from '../components/StatCard';
import { SearchBar } from '../components/SearchBar';
import { FeaturedPropertyCard } from '../components/FeaturedPropertyCard';
import { CategoryCard } from '../components/CategoryCard';
import { AgentCard } from '../components/AgentCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { FeatureCard } from '../components/FeatureCard';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 z-50 px-8 py-6"
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Building2 className="w-8 h-8 text-[#10B981]" />
            <span className="text-white text-xl font-semibold tracking-tight">LuxeState</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/properties" className="text-white/80 hover:text-white transition-colors">Properties</Link>
            <Link to="/agents" className="text-white/80 hover:text-white transition-colors">Agents</Link>
            <Link to="/about" className="text-white/80 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-white/80 hover:text-white transition-colors px-4 py-2">
              Sign In
            </button>
            <button className="bg-[#10B981] hover:bg-[#059669] text-white px-6 py-2.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50">
              Get Started
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1740479948571-3216df03c364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBtYW5zaW9ufGVufDF8fHx8MTc2OTE4ODAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury mansion"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/95 to-[#0F172A]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1600px] mx-auto px-8 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8 pt-16 lg:pt-0"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="inline-flex items-center gap-2 glass-dark px-4 py-2 rounded-full"
              >
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-white/90 text-sm">Award Winning Real Estate Agency</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }} 
                className="text-white leading-[1.1]"
                style={{ 
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em'
                }}
              >
                Discover Homes<br />
                That Define Your<br />
                <span className="text-[#10B981]">Lifestyle</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-gray-300 text-lg leading-relaxed max-w-xl"
              >
                Experience luxury living at its finest. From penthouse suites to waterfront villas, 
                we curate exceptional properties for discerning clients worldwide.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="pt-4"
              >
                <SearchBar />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex items-center gap-4 pt-4"
              >
                <button className="bg-[#10B981] hover:bg-[#059669] text-white px-8 py-4 rounded-xl flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 group">
                  <span>Explore Properties</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
                
                <button className="glass-dark text-white px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 hover:border-[#10B981]/50 group">
                  <div className="w-10 h-10 rounded-full bg-[#10B981]/20 flex items-center justify-center group-hover:bg-[#10B981]/30 transition-colors">
                    <Play className="w-4 h-4 text-[#10B981] fill-[#10B981]" />
                  </div>
                  <span>Watch Video</span>
                </button>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3 }}
                className="grid grid-cols-3 gap-4 pt-8"
              >
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-white">1200+</div>
                  <div className="text-gray-400 text-sm">Properties Sold</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-white">5000+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-white">$2.5B+</div>
                  <div className="text-gray-400 text-sm">Total Sales</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative h-[700px] hidden lg:block"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="absolute top-12 right-0 w-[400px] animate-float"
              >
                <PropertyCard 
                  price="$2,850,000"
                  beds={5}
                  baths={4}
                  sqft="4,800 sqft"
                  address="Beverly Hills, Los Angeles"
                  image="https://images.unsplash.com/photo-1706808849802-8f876ade0d1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2OTE0OTk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-[420px] right-[320px] w-[200px] animate-float-delayed"
              >
                <StatCard 
                  value="1200+"
                  label="Homes Sold"
                  trend="+12%"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-[520px] right-0 w-[200px] animate-float-slow"
              >
                <StatCard 
                  value="5000+"
                  label="Trusted by Clients"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[280px] left-12 glass-dark px-6 py-3 rounded-full shadow-xl animate-float-delayed"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#10B981]" />
                  <span className="text-white text-sm">Expert Agents</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[160px] left-0 glass-dark px-6 py-3 rounded-full shadow-xl border-[#D4AF37]/30 animate-float"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-white text-sm">Premium Service</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1600px] mx-auto px-8">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-end justify-between mb-16"
          >
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 glass-dark rounded-full">
                <span className="text-[#10B981] text-sm font-semibold">Featured Properties</span>
              </div>
              <h2 
                className="text-white text-6xl"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                Handpicked Luxury Estates
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl">
                Explore our curated selection of premium properties in the most sought-after locations worldwide.
              </p>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <button 
                onClick={() => scroll('left')}
                className="w-14 h-14 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-14 h-14 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </motion.div>

          {/* Horizontal Scroll Container */}
          <motion.div 
            ref={scrollContainerRef}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-8 overflow-x-auto scrollbar-hide pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <FeaturedPropertyCard 
              image="https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjkxNDY2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              price="$3.2M"
              title="Modern Penthouse Suite"
              location="Manhattan, New York"
              beds={4}
              baths={3}
              sqft="3,200 sqft"
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <FeaturedPropertyCard 
              image="https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMHBvb2x8ZW58MXx8fHwxNzY5MDg0NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              price="$5.8M"
              title="Oceanfront Villa"
              location="Malibu, California"
              beds={6}
              baths={5}
              sqft="6,500 sqft"
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <FeaturedPropertyCard 
              image="https://images.unsplash.com/photo-1625579002297-aeebbf69de89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGJlZHJvb218ZW58MXx8fHwxNzY5MTg4NDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              price="$2.4M"
              title="Contemporary Residence"
              location="Miami Beach, Florida"
              beds={5}
              baths={4}
              sqft="4,100 sqft"
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <FeaturedPropertyCard 
              image="https://images.unsplash.com/photo-1627141234469-24711efb373c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBob3VzZXxlbnwxfHx8fDE3NjkxNzI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              price="$4.6M"
              title="Architectural Masterpiece"
              location="Beverly Hills, CA"
              beds={5}
              baths={6}
              sqft="5,800 sqft"
            />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Luxury Property Showcase - Editorial Split Layout */}
      <section className="relative py-32 bg-[#0F172A]">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[700px] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjB2aWV3fGVufDF8fHx8MTc2OTEwMTE2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Luxury penthouse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent" />
              </div>

              {/* Floating Price Tag */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-8 left-8 glass-dark rounded-2xl p-8 shadow-2xl"
              >
                <div className="space-y-2">
                  <div className="text-[#D4AF37] text-sm uppercase tracking-wider">Starting From</div>
                  <div className="text-white text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    $12.5M
                  </div>
                </div>
              </motion.div>

              {/* Floating Stats */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="absolute top-8 -right-8 glass-dark rounded-2xl p-6 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-white text-2xl font-bold">8</div>
                    <div className="text-gray-400 text-xs">Bedrooms</div>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div className="text-center">
                    <div className="text-white text-2xl font-bold">7</div>
                    <div className="text-gray-400 text-xs">Bathrooms</div>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div className="text-center">
                    <div className="text-white text-2xl font-bold">9.2k</div>
                    <div className="text-gray-400 text-xs">Sq Ft</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="inline-block px-4 py-2 glass-dark rounded-full">
                <span className="text-[#10B981] text-sm font-semibold">Property Spotlight</span>
              </div>

              <h2 
                className="text-white text-6xl leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                Sky Penthouse<br />
                <span className="text-[#10B981]">Central Park View</span>
              </h2>

              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-[#10B981]" />
                <span className="text-lg">432 Park Avenue, Manhattan, NY 10022</span>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">
                An unparalleled masterpiece of modern luxury living. This extraordinary penthouse offers 
                breathtaking panoramic views of Central Park and the Manhattan skyline. Floor-to-ceiling 
                windows flood the space with natural light, highlighting the impeccable design and 
                world-class finishes throughout.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <div className="text-[#10B981] text-sm uppercase tracking-wider">Built</div>
                  <div className="text-white text-2xl font-semibold">2024</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[#10B981] text-sm uppercase tracking-wider">Type</div>
                  <div className="text-white text-2xl font-semibold">Penthouse</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[#10B981] text-sm uppercase tracking-wider">Parking</div>
                  <div className="text-white text-2xl font-semibold">3 Spaces</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[#10B981] text-sm uppercase tracking-wider">Status</div>
                  <div className="text-white text-2xl font-semibold">Available</div>
                </div>
              </div>

              <div className="flex gap-4 pt-8">
                <button className="bg-[#10B981] hover:bg-[#059669] text-white px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50">
                  Schedule Tour
                </button>
                <button className="glass-dark text-white px-8 py-4 rounded-xl transition-all duration-300 hover:border-[#10B981]/50">
                  View Details
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1400px] mx-auto px-8">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 space-y-4"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Why LuxeState</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Excellence in Every Detail
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We set the standard for luxury real estate with unparalleled service and expertise.
            </p>
          </motion.div>

          {/* Asymmetrical Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:mt-0"
            >
              <FeatureCard 
                icon={Shield}
                title="Trusted Security"
                description="Every transaction is secured with the highest level of encryption and legal protection for your peace of mind."
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:mt-16"
            >
              <FeatureCard 
                icon={Key}
                title="Exclusive Access"
                description="Gain entry to off-market properties and private listings available only to our distinguished clients."
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:mt-8"
            >
              <FeatureCard 
                icon={TrendingUp}
                title="Market Insights"
                description="Leverage our deep market knowledge and data-driven insights to make informed investment decisions."
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:mt-12"
            >
              <FeatureCard 
                icon={Award}
                title="Award Winning"
                description="Recognized globally for excellence in luxury real estate with numerous industry accolades."
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:mt-4"
            >
              <FeatureCard 
                icon={Users}
                title="Expert Team"
                description="Our elite agents bring decades of combined experience in the luxury property market."
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="lg:mt-20"
            >
              <FeatureCard 
                icon={Clock}
                title="24/7 Support"
                description="White-glove concierge service available around the clock to meet your every need."
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Property Categories Section */}
      <section className="relative py-32 bg-[#0F172A]">
        <div className="max-w-[1600px] mx-auto px-8">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 space-y-4"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Browse by Category</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Find Your Perfect Property Type
            </h2>
          </motion.div>

          {/* Diagonal/Offset Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <CategoryCard 
              image="https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjkxNDY2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Apartments"
              count="245"
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <CategoryCard 
              image="https://images.unsplash.com/photo-1757264119016-7e6b568b810d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMHBvb2x8ZW58MXx8fHwxNzY5MDg0NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Villas"
              count="182"
              offset
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <CategoryCard 
              image="https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjB2aWV3fGVufDF8fHx8MTc2OTEwMTE2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Penthouses"
              count="97"
              offset
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <CategoryCard 
              image="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjkxMjM0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Commercial"
              count="134"
            />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Agents Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1600px] mx-auto px-8">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 space-y-4"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Meet Our Team</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Elite Real Estate Professionals
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Work with the industry's most accomplished agents who deliver exceptional results.
            </p>
          </motion.div>

          {/* Agent Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <AgentCard 
              name="Sarah Mitchell"
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
              role="Senior Luxury Agent"
              rating={5}
              experience="12 Years"
              propertiesSold={340}
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <AgentCard 
              name="James Anderson"
              image="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
              role="Director of Sales"
              rating={5}
              experience="15 Years"
              propertiesSold={485}
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <AgentCard 
              name="Emily Chen"
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
              role="Commercial Specialist"
              rating={5}
              experience="10 Years"
              propertiesSold={290}
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <AgentCard 
              name="Michael Roberts"
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
              role="Luxury Portfolio Manager"
              rating={5}
              experience="18 Years"
              propertiesSold={520}
            />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-32 bg-[#0F172A]">
        <div className="max-w-[1400px] mx-auto px-8">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20 space-y-4"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Client Stories</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              What Our Clients Say
            </h2>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <TestimonialCard 
              quote="Working with LuxeState was an absolute pleasure. Their team found us the perfect penthouse with Central Park views. Professional, attentive, and truly exceptional service."
              author="David Morrison"
              role="CEO, Tech Innovators"
              image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
            />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <TestimonialCard 
              quote="The level of expertise and market knowledge is unmatched. They helped us navigate a complex transaction seamlessly and secured an incredible investment property."
              author="Jennifer Walsh"
              role="Investment Partner"
              image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TestimonialCard 
              quote="From our first meeting to closing day, everything was handled with the utmost professionalism. We couldn't be happier with our new waterfront villa."
              author="Robert Chen"
              role="Entrepreneur"
              image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
            />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1200px] mx-auto px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative glass-dark rounded-[3rem] overflow-hidden p-16 md:p-24 text-center"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, #10B981 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }} />
            </div>

            <div className="relative space-y-8">
              <div className="inline-block px-6 py-3 bg-[#10B981]/10 rounded-full border border-[#10B981]/30">
                <span className="text-[#10B981] font-semibold">Ready to Find Your Dream Home?</span>
              </div>

              <h2 
                className="text-white text-6xl md:text-7xl leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                Begin Your Luxury<br />
                <span className="text-[#10B981]">Living Journey</span>
              </h2>

              <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
                Schedule a private consultation with our expert team and discover how we can help you find the perfect luxury property.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                <button className="bg-[#D4AF37] hover:bg-[#C29D2F] text-[#0F172A] px-10 py-5 rounded-xl text-lg font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/30 hover:scale-105">
                  Schedule Consultation
                </button>
                <button className="glass-dark text-white px-10 py-5 rounded-xl text-lg transition-all duration-300 hover:border-[#10B981]/50">
                  Browse Properties
                </button>
              </div>

              <div className="flex items-center justify-center gap-8 pt-12 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-[#10B981]" />
                  <span>(212) 555-0123</span>
                </div>
                <div className="w-px h-6 bg-white/20" />
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#10B981]" />
                  <span>hello@luxestate.com</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-[#0F172A] border-t border-white/10 py-20">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <Building2 className="w-10 h-10 text-[#10B981]" />
                <span className="text-white text-2xl font-semibold tracking-tight">LuxeState</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-sm">
                Setting the standard for luxury real estate excellence. Curating exceptional properties for discerning clients worldwide since 2010.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group">
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group">
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group">
                  <Twitter className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 glass-dark rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#10B981] group">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>

            {/* Properties */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold text-lg">Properties</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Featured Listings</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">New Developments</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Luxury Homes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Penthouses</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Commercial</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold text-lg">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Our Team</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Press</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold text-lg">Resources</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Buyer's Guide</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Seller's Guide</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Market Reports</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Neighborhoods</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#10B981] transition-colors">Blog</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 LuxeState. All rights reserved.
            </p>
            <div className="flex items-center gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-[#10B981] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#10B981] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#10B981] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
