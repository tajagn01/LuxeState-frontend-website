import { motion } from 'framer-motion';
import { Building2, Award, Users, TrendingUp, Shield, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Trust & Integrity",
      description: "We build lasting relationships based on transparency, honesty, and unwavering commitment to our clients' best interests."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We set the highest standards in luxury real estate, delivering exceptional service and results that exceed expectations."
    },
    {
      icon: Heart,
      title: "Client-First",
      description: "Your dreams and goals are our priority. We listen, understand, and work tirelessly to make them a reality."
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "We embrace cutting-edge technology and innovative strategies to provide superior market insights and opportunities."
    }
  ];

  const milestones = [
    { year: "2010", event: "LuxeState Founded", description: "Began our journey in Manhattan" },
    { year: "2015", event: "$1B in Sales", description: "Reached first billion milestone" },
    { year: "2018", event: "International Expansion", description: "Opened offices in 5 countries" },
    { year: "2023", event: "Industry Leaders", description: "Named #1 Luxury Real Estate Firm" }
  ];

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
            <Link to="/properties" className="text-white/80 hover:text-white transition-colors">Properties</Link>
            <Link to="/agents" className="text-white/80 hover:text-white transition-colors">Agents</Link>
            <Link to="/about" className="text-[#10B981] border-b-2 border-[#10B981] pb-1">About</Link>
            <Link to="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link>
          </div>
          
          <button className="bg-[#10B981] hover:bg-[#059669] text-white px-6 py-2.5 rounded-lg transition-all duration-300">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-block px-4 py-2 glass-dark rounded-full">
                <span className="text-[#10B981] text-sm font-semibold">Our Story</span>
              </div>
              <h1 
                className="text-white text-7xl"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                Redefining Luxury<br />
                <span className="text-[#10B981]">Real Estate</span>
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Since 2010, LuxeState has been at the forefront of luxury real estate, 
                curating exceptional properties and creating unmatched experiences for 
                discerning clients worldwide. Our commitment to excellence and innovation 
                has made us the most trusted name in high-end real estate.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#10B981]" style={{ fontFamily: "'Playfair Display', serif" }}>$5B+</div>
                  <div className="text-gray-400 text-sm">Sales Volume</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#10B981]" style={{ fontFamily: "'Playfair Display', serif" }}>2,500+</div>
                  <div className="text-gray-400 text-sm">Properties</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#10B981]" style={{ fontFamily: "'Playfair Display', serif" }}>50+</div>
                  <div className="text-gray-400 text-sm">Expert Agents</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[600px] rounded-3xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
                alt="Luxury office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 glass-dark rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <Award className="w-12 h-12 text-[#D4AF37]" />
                  <div>
                    <div className="text-white font-semibold text-lg">Award Winning</div>
                    <div className="text-gray-300 text-sm">#1 Luxury Real Estate Firm 2023</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full mb-4">
              <span className="text-[#10B981] text-sm font-semibold">Our Values</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-dark rounded-2xl p-8 text-center hover:border-[#10B981]/50 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#10B981]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-[#10B981]" />
                </div>
                <h3 className="text-white text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full mb-4">
              <span className="text-[#10B981] text-sm font-semibold">Our Journey</span>
            </div>
            <h2 
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Key Milestones
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#10B981]/30" />
            
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 ${index % 2 === 0 ? 'pr-8 lg:pr-16 text-right' : 'pl-8 lg:pl-16 text-left'} lg:w-1/2 ${index % 2 === 0 ? 'lg:ml-0' : 'lg:ml-auto'}`}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#10B981] rounded-full" />
                <div className="glass-dark rounded-2xl p-8">
                  <div className="text-[#10B981] text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {milestone.year}
                  </div>
                  <h3 className="text-white text-2xl font-semibold mb-2">{milestone.event}</h3>
                  <p className="text-gray-400">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-dark rounded-3xl p-16 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10B981]/10 rounded-full border border-[#10B981]/30 mb-6">
              <Users className="w-5 h-5 text-[#10B981]" />
              <span className="text-[#10B981] font-semibold">Join Us</span>
            </div>
            <h2 
              className="text-white text-5xl mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Become Part of Our Story
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We're always looking for passionate professionals who share our vision 
              of excellence in luxury real estate.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/agents">
                <button className="bg-[#10B981] hover:bg-[#059669] text-white px-10 py-5 rounded-xl text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50">
                  Meet Our Team
                </button>
              </Link>
              <Link to="/contact">
                <button className="glass-dark text-white px-10 py-5 rounded-xl text-lg transition-all duration-300 hover:border-[#10B981]/50">
                  Get in Touch
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
