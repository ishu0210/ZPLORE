import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Code, Brain, Database, Lock, ArrowRight, CheckCircle, Zap } from 'lucide-react';

export default function ProductDetailPage() {
  const { slug } = useParams();

  const products = {
    'devsec': {
      name: 'DEVSEC',
      tagline: 'AI-Powered Security Analysis & Secure Development Platform',
      icon: Shield,
      description: 'Comprehensive security scanning and vulnerability detection platform that integrates seamlessly into your development workflow. Protect your codebase with intelligent threat detection and automated security audits.',
      features: [
        'Real-time Code Scanning',
        'AI-Powered Vulnerability Detection',
        'Automated Security Audits',
        'Compliance Checks (SOC2, GDPR, HIPAA)',
        'Detailed Security Reports',
        'IDE Integrations',
        'CI/CD Pipeline Integration',
        'Team Collaboration Tools',
      ],
      useCases: [
        'Development Teams requiring continuous security monitoring',
        'Enterprise applications with compliance requirements',
        'Startups building secure products from day one',
        'Organizations managing sensitive data',
      ],
      techStack: ['Python', 'FastAPI', 'TensorFlow', 'React', 'PostgreSQL', 'Docker'],
    },
    'zip': {
      name: 'ZIP',
      tagline: 'Advanced GitHub Intelligence Platform',
      icon: Code,
      description: 'Transform your GitHub data into actionable insights with AI-powered analytics. ZIP provides deep visibility into code quality, team productivity, and repository health.',
      features: [
        'AI-Powered Code Analysis',
        'Team Productivity Metrics',
        'Repository Health Monitoring',
        'Developer Performance Insights',
        'Security Vulnerability Tracking',
        'Custom Analytics Dashboards',
        'Automated Code Reviews',
        'Trend Analysis & Predictions',
      ],
      useCases: [
        'Engineering leaders tracking team performance',
        'Organizations with multiple repositories',
        'Teams optimizing development workflows',
        'Enterprises requiring code quality metrics',
      ],
      techStack: ['Node.js', 'React', 'GitHub API', 'PostgreSQL', 'Redis', 'AWS'],
    },
    'jarvis': {
      name: 'JARVIS',
      tagline: 'Enterprise AI Agent Platform',
      icon: Brain,
      description: 'Multi-agent AI system designed for enterprise business automation. JARVIS orchestrates intelligent workflows, automates complex tasks, and provides AI-powered decision support.',
      features: [
        'Multi-Agent System Architecture',
        'Business Process Automation',
        'Intelligent Workflow Orchestration',
        'Knowledge Management & Retrieval',
        'Natural Language Processing',
        'Custom AI Agent Development',
        'Enterprise Integration (CRM, ERP)',
        'Advanced Analytics & Reporting',
      ],
      useCases: [
        'Enterprises automating business operations',
        'Organizations implementing AI-driven workflows',
        'Companies requiring intelligent assistants',
        'Teams managing complex processes',
      ],
      techStack: ['Python', 'LangChain', 'OpenAI', 'FastAPI', 'React', 'PostgreSQL'],
    },
    'college-rag': {
      name: 'College RAG Intelligence',
      tagline: 'AI-Powered Institutional Knowledge Platform',
      icon: Database,
      description: 'Comprehensive knowledge management platform for educational institutions. Leverages RAG (Retrieval-Augmented Generation) technology to provide instant access to institutional knowledge.',
      features: [
        'Intelligent Search Across All Resources',
        'AI Academic Assistant',
        'Knowledge Retrieval System',
        'Administrative Intelligence',
        'Student Support Automation',
        'Document Management',
        'Multi-language Support',
        'Analytics & Insights Dashboard',
      ],
      useCases: [
        'Universities managing institutional knowledge',
        'Colleges enhancing student support',
        'Educational institutions digitizing resources',
        'Campuses implementing AI assistants',
      ],
      techStack: ['Python', 'LangChain', 'Vector DB', 'React', 'FastAPI', 'AWS'],
    },
    'audio-transfer': {
      name: 'Secure Audio Transfer',
      tagline: 'Revolutionary Audio-Based Secure Communication',
      icon: Lock,
      description: 'Innovative secure data transfer system using audio channels. Enables offline, encrypted communication through sound waves, perfect for sensitive data transfer in restricted environments.',
      features: [
        'Offline Data Transfer',
        'Military-Grade Encryption',
        'Audio-Based Communication',
        'Cross-Platform Compatibility',
        'No Internet Required',
        'Disaster Recovery Communication',
        'High-Security Environments',
        'Air-Gapped Network Communication',
      ],
      useCases: [
        'High-security environments requiring offline transfer',
        'Disaster recovery communication systems',
        'Air-gapped networks requiring data exchange',
        'Military and defense applications',
      ],
      techStack: ['Python', 'Signal Processing', 'Cryptography', 'React', 'WebAudio API'],
    },
  };

  const product = products[slug as keyof typeof products];

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Products
            </Link>

            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 glass rounded-3xl flex items-center justify-center">
                <product.icon className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-5xl md:text-7xl font-bold mb-2">{product.name}</h1>
                <p className="text-xl text-white/70">{product.tagline}</p>
              </div>
            </div>

            <p className="text-xl text-white/80 max-w-3xl mb-12">
              {product.description}
            </p>

            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
            >
              Request Demo
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Key Features</h2>
            <p className="text-white/60 text-lg">Everything you need in one platform</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6"
              >
                <CheckCircle className="w-6 h-6 mb-4 text-white" />
                <p className="font-medium">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Use Cases</h2>
            <p className="text-white/60 text-lg">Perfect for various scenarios</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {product.useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 flex items-start gap-4"
              >
                <Zap className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-lg">{useCase}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-32 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Technology Stack</h2>
            <p className="text-white/60 text-lg">Built with industry-leading technologies</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {product.techStack.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 glass rounded-full font-medium"
              >
                {tech}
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Contact us to learn more about {product.name} and how it can transform your operations
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center justify-center gap-2"
                >
                  Contact Sales
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/products"
                  className="px-8 py-4 glass glass-hover rounded-full font-semibold inline-flex items-center justify-center gap-2"
                >
                  View All Products
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
