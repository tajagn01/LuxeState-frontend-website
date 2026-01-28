import { motion } from 'framer-motion';
import { Building2, Star, Mail, Phone, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AgentsPage() {
  const agents = [
    {
      id: 1,
      name: "Sarah Mitchell",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      role: "Senior Luxury Agent",
      rating: 5,
      experience: "12 Years",
      propertiesSold: 340,
      specialization: "Luxury Penthouses",
      email: "sarah.mitchell@luxestate.com",
      phone: "(212) 555-0123"
    },
    {
      id: 2,
      name: "James Anderson",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
      role: "Director of Sales",
      rating: 5,
      experience: "15 Years",
      propertiesSold: 485,
      specialization: "Waterfront Properties",
      email: "james.anderson@luxestate.com",
      phone: "(310) 555-0124"
    },
    {
      id: 3,
      name: "Emily Chen",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      role: "Commercial Specialist",
      rating: 5,
      experience: "10 Years",
      propertiesSold: 290,
      specialization: "Commercial Real Estate",
      email: "emily.chen@luxestate.com",
      phone: "(415) 555-0125"
    },
    {
      id: 4,
      name: "Michael Roberts",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      role: "Luxury Portfolio Manager",
      rating: 5,
      experience: "18 Years",
      propertiesSold: 520,
      specialization: "Estate Properties",
      email: "michael.roberts@luxestate.com",
      phone: "(212) 555-0126"
    },
    {
      id: 5,
      name: "Olivia Martinez",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
      role: "International Agent",
      rating: 5,
      experience: "14 Years",
      propertiesSold: 410,
      specialization: "International Properties",
      email: "olivia.martinez@luxestate.com",
      phone: "(305) 555-0127"
    },
    {
      id: 6,
      name: "David Thompson",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
      role: "Investment Advisor",
      rating: 5,
      experience: "16 Years",
      propertiesSold: 450,
      specialization: "Investment Properties",
      email: "david.thompson@luxestate.com",
      phone: "(917) 555-0128"
    }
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
            <Link to="/agents" className="text-[#10B981] border-b-2 border-[#10B981] pb-1">Agents</Link>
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
            className="text-center space-y-6"
          >
            <div className="inline-block px-4 py-2 glass-dark rounded-full">
              <span className="text-[#10B981] text-sm font-semibold">Meet Our Team</span>
            </div>
            <h1 
              className="text-white text-7xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Elite Real Estate<br />
              <span className="text-[#10B981]">Professionals</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              Work with the industry's most accomplished agents who deliver exceptional results 
              and provide unparalleled expertise in luxury real estate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1E293B]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Expert Agents' },
              { value: '2,500+', label: 'Properties Sold' },
              { value: '$5B+', label: 'Sales Volume' },
              { value: '98%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-[#10B981] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-dark rounded-2xl overflow-hidden group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(agent.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-white text-2xl font-semibold mb-1">{agent.name}</h3>
                    <p className="text-[#10B981]">{agent.role}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Experience</span>
                      <span className="text-white font-semibold">{agent.experience}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Properties Sold</span>
                      <span className="text-white font-semibold">{agent.propertiesSold}+</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Specialization</span>
                      <span className="text-white font-semibold">{agent.specialization}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Mail className="w-4 h-4 text-[#10B981]" />
                      <span>{agent.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Phone className="w-4 h-4 text-[#10B981]" />
                      <span>{agent.phone}</span>
                    </div>
                  </div>

                  <button className="w-full bg-[#10B981] hover:bg-[#059669] text-white py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50">
                    Contact Agent
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-[#0F172A] to-[#1E293B]">
        <div className="max-w-[1200px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-dark rounded-3xl p-16 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10B981]/10 rounded-full border border-[#10B981]/30 mb-6">
              <Award className="w-5 h-5 text-[#10B981]" />
              <span className="text-[#10B981] font-semibold">Join Our Team</span>
            </div>
            <h2 
              className="text-white text-5xl mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Become a LuxeState Agent
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We're always looking for talented professionals to join our elite team. 
              If you have a passion for luxury real estate, we'd love to hear from you.
            </p>
            <button className="bg-[#D4AF37] hover:bg-[#C29D2F] text-[#0F172A] px-10 py-5 rounded-xl text-lg font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/30">
              Apply Now
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
