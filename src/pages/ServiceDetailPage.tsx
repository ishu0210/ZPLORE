import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Shield, Rocket, Zap, ArrowRight, CheckCircle } from 'lucide-react';

export default function ServiceDetailPage() {
  const { slug } = useParams();

  const services = {
    'product-development': {
      name: 'Custom Product Development',
      icon: Rocket,
      description: 'We bring your product vision to life with end-to-end development services, from initial concept through to successful launch and beyond.',
      overview: 'Our product development service combines technical expertise with strategic thinking to create products that users love and businesses rely on.',
      workflow: [
        'Discovery & Requirements Analysis',
        'Product Design & Architecture',
        'Agile Development & Iterations',
        'Quality Assurance & Testing',
        'Deployment & Launch',
        'Ongoing Support & Maintenance',
      ],
      deliverables: [
        'Complete Product Specification',
        'Technical Architecture Documentation',
        'Fully Functional Product',
        'Source Code & Documentation',
        'Deployment Pipeline',
        'Training & Handover',
      ],
      techStack: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
    },
    'ai-solutions': {
      name: 'AI Solutions Development',
      icon: Cpu,
      description: 'Transform your business with custom AI and machine learning solutions designed to solve your unique challenges.',
      overview: 'We develop intelligent systems that learn, adapt, and provide actionable insights to drive business growth.',
      workflow: [
        'Use Case Analysis & Planning',
        'Data Assessment & Preparation',
        'Model Development & Training',
        'Integration & Deployment',
        'Monitoring & Optimization',
        'Continuous Improvement',
      ],
      deliverables: [
        'Custom AI Models',
        'API Integration',
        'User Interface',
        'Model Documentation',
        'Training Data Pipeline',
        'Performance Monitoring Dashboard',
      ],
      techStack: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'FastAPI', 'AWS'],
    },
    'rag-systems': {
      name: 'Enterprise RAG Systems',
      icon: Database,
      description: 'Build intelligent knowledge management systems that provide instant access to your organizational information.',
      overview: 'Our RAG (Retrieval-Augmented Generation) systems combine the power of AI with your proprietary data for accurate, context-aware responses.',
      workflow: [
        'Knowledge Base Assessment',
        'Data Ingestion & Processing',
        'Vector Database Setup',
        'RAG Pipeline Development',
        'Interface Development',
        'Deployment & Training',
      ],
      deliverables: [
        'Custom RAG System',
        'Knowledge Base Integration',
        'Search Interface',
        'Admin Dashboard',
        'Analytics & Reporting',
        'API Documentation',
      ],
      techStack: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'PostgreSQL', 'React', 'FastAPI'],
    },
    'cybersecurity': {
      name: 'Cybersecurity Solutions',
      icon: Shield,
      description: 'Comprehensive security solutions to protect your applications, data, and infrastructure from evolving threats.',
      overview: 'We implement multi-layered security strategies combining prevention, detection, and response capabilities.',
      workflow: [
        'Security Assessment & Audit',
        'Threat Modeling',
        'Solution Design',
        'Implementation & Integration',
        'Penetration Testing',
        'Ongoing Monitoring',
      ],
      deliverables: [
        'Security Architecture',
        'Implementation Code',
        'Security Monitoring Tools',
        'Incident Response Plan',
        'Compliance Documentation',
        'Training Materials',
      ],
      techStack: ['Python', 'Node.js', 'SIEM Tools', 'Encryption Libraries', 'AWS Security', 'Docker'],
    },
    'developer-platforms': {
      name: 'Developer Platforms',
      icon: Code,
      description: 'Build tools and platforms that enhance developer productivity and streamline software development workflows.',
      overview: 'We create developer-centric platforms that simplify complex tasks and accelerate development cycles.',
      workflow: [
        'Developer Needs Analysis',
        'Platform Design & UX',
        'Core Functionality Development',
        'Integration Capabilities',
        'Beta Testing with Developers',
        'Launch & Documentation',
      ],
      deliverables: [
        'Platform Application',
        'API & SDK',
        'Developer Documentation',
        'Integration Examples',
        'Admin Dashboard',
        'Monitoring & Analytics',
      ],
      techStack: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Redis', 'AWS'],
    },
    'digital-transformation': {
      name: 'Digital Transformation',
      icon: Zap,
      description: 'Modernize your business operations with cutting-edge technology and innovative digital solutions.',
      overview: 'We help organizations embrace digital technologies to improve processes, enhance customer experiences, and drive business growth.',
      workflow: [
        'Current State Assessment',
        'Digital Strategy Development',
        'Technology Selection',
        'Phased Implementation',
        'Change Management',
        'Continuous Optimization',
      ],
      deliverables: [
        'Digital Strategy Document',
        'Technology Roadmap',
        'Modernized Systems',
        'Integration Solutions',
        'Training Programs',
        'Success Metrics Dashboard',
      ],
      techStack: ['Cloud Platforms', 'Microservices', 'APIs', 'Modern Frontend', 'DevOps Tools', 'Analytics'],
    },
  };

  const service = services[slug as keyof typeof services];

  if (!service) {
    return <Navigate to="/services" replace />;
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
              to="/services"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Services
            </Link>

            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 glass rounded-3xl flex items-center justify-center">
                <service.icon className="w-12 h-12" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold">{service.name}</h1>
            </div>

            <p className="text-xl text-white/80 max-w-3xl mb-8">
              {service.description}
            </p>

            <p className="text-lg text-white/60 max-w-3xl mb-12">
              {service.overview}
            </p>

            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
            >
              Request Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Workflow</h2>
            <p className="text-white/60 text-lg">Structured process for success</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.workflow.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-4xl font-bold text-white/20 mb-3">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <p className="font-medium text-lg">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">What You Get</h2>
            <p className="text-white/60 text-lg">Comprehensive deliverables</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6 flex items-start gap-4"
              >
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="font-medium">{item}</p>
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
            <p className="text-white/60 text-lg">Tools and technologies we use</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {service.techStack.map((tech, index) => (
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Work Together</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Ready to get started? Contact us to discuss your project requirements
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center justify-center gap-2"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="px-8 py-4 glass glass-hover rounded-full font-semibold inline-flex items-center justify-center gap-2"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
