import { motion } from 'framer-motion';
import { ArrowRight, Shield, Cpu, Network, Code, Database, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero3D from '../components/Hero3D';
import Background3D from '../components/Background3D';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function HomePage() {
  const products = [
    {
      name: 'DEVSEC',
      description: 'AI-Powered Security Analysis & Secure Development Platform',
      icon: Shield,
      slug: 'devsec',
    },
    {
      name: 'ZIP',
      description: 'Advanced GitHub Intelligence Platform',
      icon: Code,
      slug: 'zip',
    },
    {
      name: 'JARVIS',
      description: 'Enterprise AI Agent Platform',
      icon: Cpu,
      slug: 'jarvis',
    },
    {
      name: 'College RAG',
      description: 'AI-powered institutional knowledge platform',
      icon: Database,
      slug: 'college-rag',
    },
    {
      name: 'Audio Transfer',
      description: 'Revolutionary audio-based secure communication',
      icon: Lock,
      slug: 'audio-transfer',
    },
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI',
    'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'TensorFlow', 'PyTorch'
  ];

  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '100+', label: 'Community Members' },
    { value: '10+', label: 'Enterprise Clients' },
    { value: '5+', label: 'Products Built' },
  ];

  const faqs = [
    {
      question: 'What is Zplore?',
      answer: 'Zplore is an innovation community and talent ecosystem that empowers builders, developers, and innovators to explore and create cutting-edge technology solutions.',
    },
    {
      question: 'What is Zeus?',
      answer: 'Zeus is the product-building startup under Zplore that develops AI, cybersecurity, developer tools, enterprise software, and custom solutions for businesses worldwide.',
    },
    {
      question: 'How can I join the community?',
      answer: 'You can join our community by visiting our Community page and filling out the interest form. We welcome builders, developers, and innovators from all backgrounds.',
    },
    {
      question: 'Do you offer custom development services?',
      answer: 'Yes, Zeus provides comprehensive custom development services including AI solutions, enterprise software, cybersecurity platforms, and digital transformation projects.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We serve various industries including Healthcare, Education, FinTech, Manufacturing, Logistics, and SaaS companies with tailored technology solutions.',
    },
  ];

  return (
    <div className="relative">
      <Background3D />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Hero3D />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
              Building the Future
              <br />
              <span className="text-gradient">Through Innovation</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
              Zplore empowers builders. Zeus transforms ideas into enterprise-grade products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/about"
                className="px-8 py-4 glass glass-hover rounded-full font-semibold inline-flex items-center justify-center gap-2 group"
              >
                Explore Ecosystem
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center justify-center gap-2"
              >
                View Products
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Technologies */}
      <section className="py-20">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Trusted Technologies</h2>
            <p className="text-white/60 text-lg">Built with industry-leading tools and frameworks</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 glass rounded-full text-sm font-medium"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Featured Products</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Enterprise-grade solutions powered by AI and advanced technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Link to={`/products/${product.slug}`} className="block">
                  <div className="glass glass-hover rounded-3xl p-8 h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                      <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <product.icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                      <p className="text-white/60 mb-6">{product.description}</p>
                      <div className="flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">What We Build</h2>
            <p className="text-white/60 text-lg">Cutting-edge solutions across multiple domains</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'AI Solutions', desc: 'Advanced machine learning and AI platforms' },
              { title: 'Cybersecurity', desc: 'Enterprise-grade security and threat detection' },
              { title: 'Developer Tools', desc: 'Productivity platforms for modern teams' },
              { title: 'Enterprise Software', desc: 'Custom solutions for business operations' },
              { title: 'RAG Systems', desc: 'Intelligent knowledge management platforms' },
              { title: 'Custom Projects', desc: 'Tailored solutions for unique requirements' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-32 relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Join Our Innovation Network</h2>
            <p className="text-xl text-white/70 mb-12 max-w-3xl mx-auto">
              Explore your ideas with us. Collaborate with brilliant minds. Build the future together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="glass rounded-2xl p-8">
                <Network className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Connect</h3>
                <p className="text-white/60">Join a thriving network of builders and innovators</p>
              </div>
              <div className="glass rounded-2xl p-8">
                <Cpu className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Explore</h3>
                <p className="text-white/60">Turn your ideas into reality with our support</p>
              </div>
              <div className="glass rounded-2xl p-8">
                <Code className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Build</h3>
                <p className="text-white/60">Collaborate on cutting-edge projects</p>
              </div>
            </div>
            <Link
              to="/about"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
            >
              Learn About Community
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 relative">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-white/60 text-lg">Everything you need to know</p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/70 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Build the Future?</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Let's discuss how we can help transform your ideas into reality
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
