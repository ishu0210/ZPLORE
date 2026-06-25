import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Code, Brain, Database, Lock, ArrowRight } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    {
      name: 'DEVSEC',
      tagline: 'AI-Powered Security Analysis & Secure Development Platform',
      description: 'Comprehensive security scanning and vulnerability detection for modern development teams',
      icon: Shield,
      slug: 'devsec',
      category: 'Security',
    },
    {
      name: 'ZIP',
      tagline: 'Advanced GitHub Intelligence Platform',
      description: 'Transform your GitHub data into actionable insights with AI-powered analytics',
      icon: Code,
      slug: 'zip',
      category: 'Developer Tools',
    },
    {
      name: 'JARVIS',
      tagline: 'Enterprise AI Agent Platform',
      description: 'Multi-agent AI system for business automation and intelligent workflows',
      icon: Brain,
      slug: 'jarvis',
      category: 'AI',
    },
    {
      name: 'College RAG Intelligence',
      tagline: 'Institutional Knowledge Platform',
      description: 'AI-powered knowledge management and intelligent search for educational institutions',
      icon: Database,
      slug: 'college-rag',
      category: 'Education',
    },
    {
      name: 'Secure Audio Transfer',
      tagline: 'Revolutionary Audio-Based Communication',
      description: 'Secure data transfer through audio channels for offline and encrypted communication',
      icon: Lock,
      slug: 'audio-transfer',
      category: 'Security',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Our
              <br />
              <span className="text-gradient">Product Ecosystem</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
              Enterprise-grade solutions powered by AI and cutting-edge technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link to={`/products/${product.slug}`} className="block h-full">
                  <div className="glass rounded-3xl p-8 md:p-12 h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <product.icon className="w-10 h-10" />
                        </div>
                        <span className="px-4 py-2 glass rounded-full text-sm font-medium">
                          {product.category}
                        </span>
                      </div>

                      <h2 className="text-4xl font-bold mb-3">{product.name}</h2>
                      <p className="text-lg text-white/80 mb-4">{product.tagline}</p>
                      <p className="text-white/60 mb-8">{product.description}</p>

                      <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                        Learn More
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Need a Custom Solution?</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                We build tailored products to solve your unique business challenges
              </p>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                Discuss Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
