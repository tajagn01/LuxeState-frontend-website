import { motion } from 'framer-motion';
import { Building2, Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const offices = [
    {
      city: "New York",
      address: "432 Park Avenue, Suite 2500",
      state: "New York, NY 10022",
      phone: "(212) 555-0123",
      email: "ny@luxestate.com"
    },
    {
      city: "Los Angeles",
      address: "9200 Sunset Boulevard",
      state: "Los Angeles, CA 90069",
      phone: "(310) 555-0124",
      email: "la@luxestate.com"
    },
    {
      city: "Miami",
      address: "1395 Brickell Avenue",
      state: "Miami, FL 33131",
      phone: "(305) 555-0125",
      email: "miami@luxestate.com"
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
            <Link to="/agents" className="text-white/80 hover:text-white transition-colors">Agents</Link>
            <Link to="/about" className="text-white/80 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="text-[#10B981] border-b-2 border-[#10B981] pb-1">Contact</Link>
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
              <span className="text-[#10B981] text-sm font-semibold">Get in Touch</span>
            </div>
            <h1
              className="text-white text-7xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Let's Start a<br />
              <span className="text-[#10B981]">Conversation</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Whether you're buying, selling, or just exploring, our team is here
              to provide expert guidance every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className=""
            >
              <div className="glass-dark rounded-[2rem] p-8 md:p-12 h-full">
                <div className="mb-8">
                  <h2 className="text-white text-3xl font-semibold mb-2">Send us a Message</h2>
                  <p className="text-gray-400">Fill out the form below and we'll get back to you shortly.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-gray-300 text-sm font-medium ml-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 focus:border-[#10B981] focus:bg-white/10 focus:outline-none transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-gray-300 text-sm font-medium ml-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 focus:border-[#10B981] focus:bg-white/10 focus:outline-none transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-gray-300 text-sm font-medium ml-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 focus:border-[#10B981] focus:bg-white/10 focus:outline-none transition-all duration-300"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-gray-300 text-sm font-medium ml-1">Subject *</label>
                      <div className="relative">
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-[#10B981] focus:bg-white/10 focus:outline-none transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-[#0F172A]">Select a subject</option>
                          <option value="buying" className="bg-[#0F172A]">Buying Property</option>
                          <option value="selling" className="bg-[#0F172A]">Selling Property</option>
                          <option value="consultation" className="bg-[#0F172A]">Schedule Consultation</option>
                          <option value="other" className="bg-[#0F172A]">Other Inquiry</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-300 text-sm font-medium ml-1">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 focus:border-[#10B981] focus:bg-white/10 focus:outline-none transition-all duration-300 resize-none"
                      placeholder="Tell us about your real estate needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 text-lg font-semibold group"
                  >
                    <span>Send Message</span>
                    <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8 flex flex-col h-full"
            >
              <div className="glass-dark rounded-[2rem] p-8 space-y-8">
                <div>
                  <h3 className="text-white text-xl font-semibold mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#10B981]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Call Us</div>
                        <div className="text-white text-lg font-medium hover:text-[#10B981] transition-colors cursor-pointer">(212) 555-0123</div>
                        <div className="text-gray-500 text-xs mt-1">Mon-Fri from 9am to 6pm</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#10B981]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Email Us</div>
                        <div className="text-white text-lg font-medium hover:text-[#10B981] transition-colors cursor-pointer">hello@luxestate.com</div>
                        <div className="text-gray-500 text-xs mt-1">We reply within 24 hours</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#10B981]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm mb-1">Office Hours</div>
                        <div className="text-white text-lg font-medium">9:00 AM - 7:00 PM</div>
                        <div className="text-gray-500 text-xs mt-1">Every day</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-dark rounded-[2rem] p-8 flex-1 flex flex-col justify-center">
                <h3 className="text-white text-xl font-semibold mb-4">Quick Response</h3>
                <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                  Need immediate assistance? Our concierge team is standing by to help you find your dream property.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-white text-[#0F172A] py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg shadow-white/5 active:scale-95 text-sm">
                    Schedule Call
                  </button>
                  <button className="flex-1 bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 py-3.5 rounded-xl font-semibold hover:bg-[#10B981]/20 transition-all duration-300 active:scale-95 text-sm">
                    Live Chat
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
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
              <span className="text-[#10B981] text-sm font-semibold">Our Offices</span>
            </div>
            <h2
              className="text-white text-6xl"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Visit Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-dark rounded-2xl p-8 hover:border-[#10B981]/50 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#10B981]/10 rounded-2xl flex items-center justify-center mb-6">
                  <MapPin className="w-7 h-7 text-[#10B981]" />
                </div>
                <h3 className="text-white text-2xl font-semibold mb-4">{office.city}</h3>
                <div className="space-y-3 text-gray-400">
                  <p>{office.address}<br />{office.state}</p>
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#10B981]" />
                      <span className="text-sm">{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#10B981]" />
                      <span className="text-sm">{office.email}</span>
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
