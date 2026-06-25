import { motion } from 'framer-motion';
import { ArrowRight, Shield, Code, Brain, Database, Lock, BarChart, Zap, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ZeusPage() {
  const products = [
    {
      name: 'DEVSEC',
      description: 'AI-Powered Security Analysis & Secure Development Platform',
      icon: Shield,
      slug: 'devsec',
      features: ['Code Scanning', 'Vulnerability Detection', 'Automated Reports'],
    },
    {
      name: 'ZIP',
      description: 'Advanced GitHub Intelligence Platform',
      icon: Code,
      slug: 'zip',
      features: ['AI Code Analysis', 'Team Analytics', 'Security Monitoring'],
    },
    {
      name: 'JARVIS',
      description: 'Enterprise AI Agent Platform',
      icon: Brain,
      slug: 'jarvis',
      features: ['Multi-Agent System', 'Business Automation', 'Workflow Orchestration'],
    },
    {
      name: 'College RAG',
      description: 'AI-powered institutional knowledge platform',
      icon: Database,
      slug: 'college-rag',
      features: ['Smart Search', 'Academic Assistant', 'Knowledge Retrieval'],
    },
    {
      name: 'Audio Transfer',
      description: 'Revolutionary audio-based secure communication',
      icon: Lock,
      slug: 'audio-transfer',
      features: ['Offline Transfer', 'Encrypted Communication', 'Cross-Platform'],
    },
  ];

  const advantages = [
    {
      icon: Zap,
      title: 'Rapid Development',
      desc: 'Fast-track from concept to production with agile methodologies',
    },
    {
      icon: Shield,
      title: 'Security First',
      desc: 'Enterprise-grade security built into every solution',
    },
    {
      icon: Brain,
      title: 'AI-Powered',
      desc: 'Leveraging cutting-edge AI for intelligent automation',
    },
    {
      icon: BarChart,
      title: 'Scalable Architecture',
      desc: 'Built to grow with your business needs',
    },
  ];

  const process = [
    { step: '01', title: 'Discovery', desc: 'Understanding your unique requirements' },
    { step: '02', title: 'Design', desc: 'Creating optimal technical architecture' },
    { step: '03', title: 'Development', desc: 'Building with best practices and innovation' },
    { step: '04', title: 'Delivery', desc: 'Seamless deployment and ongoing support' },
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
            <div className="inline-block px-4 py-2 glass rounded-full text-sm font-medium mb-6">
              Product Development Company
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Zeus</span>
              <br />
              AI, Cybersecurity & Enterprise Products
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
              Transforming ideas into enterprise-grade products through innovation, intelligence, and excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center justify-center gap-2"
              >
                View Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 glass glass-hover rounded-full font-semibold inline-flex items-center justify-center gap-2"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Zeus */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Why Zeus</h2>
            <p className="text-white/60 text-lg">Excellence in every dimension</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Products</h2>
            <p className="text-white/60 text-lg">Enterprise solutions built for the future</p>
          </motion.div>

          <div className="space-y-8">
            {products.map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-3xl p-8 md:p-12 group cursor-pointer"
              >
                <Link to={`/products/${product.slug}`} className="flex flex-col md:flex-row items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <product.icon className="w-10 h-10" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-3">{product.name}</h3>
                    <p className="text-white/70 text-lg mb-6">{product.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm">
                          <CheckCircle className="w-4 h-4" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex items-center">
                    <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                      Learn More
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-32 relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Process</h2>
            <p className="text-white/60 text-lg">From concept to launch</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="glass rounded-3xl p-8">
                  <div className="text-6xl font-bold text-white/20 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Excellence */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Technology Excellence</h2>
            <p className="text-white/60 text-lg">Built with cutting-edge technologies</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'AI & Machine Learning', items: ['TensorFlow', 'PyTorch', 'OpenAI', 'Custom Models'] },
              { title: 'Backend Technologies', items: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL'] },
              { title: 'Frontend Frameworks', items: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
              { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'] },
              { title: 'Security', items: ['OAuth', 'JWT', 'Encryption', 'Compliance'] },
              { title: 'Analytics', items: ['Real-time Data', 'Dashboards', 'Insights', 'Reporting'] },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold mb-4">{tech.title}</h3>
                <div className="space-y-2">
                  {tech.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-white/60">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Build Together</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Transform your vision into reality with Zeus's expertise
              </p>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
