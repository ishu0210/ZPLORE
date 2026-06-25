import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code, Cpu, Database, Shield, Rocket, Zap, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      name: 'Custom Product Development',
      description: 'End-to-end product development from concept to launch',
      icon: Rocket,
      slug: 'product-development',
    },
    {
      name: 'AI Solutions Development',
      description: 'Custom AI and machine learning solutions for your business',
      icon: Cpu,
      slug: 'ai-solutions',
    },
    {
      name: 'Enterprise RAG Systems',
      description: 'Intelligent knowledge management and retrieval systems',
      icon: Database,
      slug: 'rag-systems',
    },
    {
      name: 'Cybersecurity Solutions',
      description: 'Comprehensive security platforms and threat detection',
      icon: Shield,
      slug: 'cybersecurity',
    },
    {
      name: 'Developer Platforms',
      description: 'Tools and platforms that enhance developer productivity',
      icon: Code,
      slug: 'developer-platforms',
    },
    {
      name: 'Digital Transformation',
      description: 'Modernize your business with cutting-edge technology',
      icon: Zap,
      slug: 'digital-transformation',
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
              <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link to={`/services/${service.slug}`} className="block h-full">
                  <div className="glass rounded-3xl p-8 h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="w-8 h-8" />
                      </div>

                      <h2 className="text-2xl font-bold mb-3">{service.name}</h2>
                      <p className="text-white/60 mb-6">{service.description}</p>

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

      {/* Why Choose Us */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Why Choose Zeus</h2>
            <p className="text-white/60 text-lg">Excellence in every project</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Team',
                desc: 'Seasoned engineers and architects with deep expertise',
              },
              {
                title: 'Proven Track Record',
                desc: '50+ successful projects delivered across industries',
              },
              {
                title: 'Cutting-Edge Tech',
                desc: 'Latest technologies and best practices implemented',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Start Your Project</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Let's discuss how we can help bring your vision to life
              </p>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
