import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building, Shield, Database, BarChart, Users, Code, ArrowRight, CheckCircle } from 'lucide-react';

export default function EnterprisePage() {
  const solutions = [
    {
      icon: Database,
      title: 'Enterprise RAG Systems',
      description: 'Intelligent knowledge management platforms that provide instant access to organizational information with AI-powered search and retrieval.',
      benefits: ['Instant Knowledge Access', 'AI-Powered Search', 'Multi-Source Integration', 'Scalable Architecture'],
    },
    {
      icon: Code,
      title: 'Custom GitHub for Companies',
      description: 'Private GitHub intelligence platform with advanced analytics, security monitoring, and team productivity insights.',
      benefits: ['Code Analytics', 'Team Performance', 'Security Monitoring', 'Custom Workflows'],
    },
    {
      icon: BarChart,
      title: 'Project Management Systems',
      description: 'AI-powered project management platforms tailored to your workflow with predictive analytics and intelligent automation.',
      benefits: ['AI Predictions', 'Resource Planning', 'Team Analytics', 'Custom Dashboards'],
    },
    {
      icon: Users,
      title: 'Internal AI Assistants',
      description: 'Custom AI assistants trained on your company data to support employees, automate tasks, and enhance productivity.',
      benefits: ['Employee Support', 'Task Automation', 'Knowledge Base', '24/7 Availability'],
    },
    {
      icon: Shield,
      title: 'Security Platforms',
      description: 'Comprehensive security solutions including threat detection, vulnerability scanning, and compliance management.',
      benefits: ['Threat Detection', 'Compliance Tools', 'Automated Audits', 'Real-time Monitoring'],
    },
    {
      icon: Building,
      title: 'Digital Transformation',
      description: 'Complete digital transformation services to modernize your operations, processes, and customer experiences.',
      benefits: ['Process Automation', 'Cloud Migration', 'System Integration', 'Change Management'],
    },
  ];

  const industries = [
    { name: 'Healthcare', desc: 'HIPAA-compliant solutions for patient care and operations' },
    { name: 'Education', desc: 'Learning platforms and administrative systems' },
    { name: 'FinTech', desc: 'Secure financial platforms and payment systems' },
    { name: 'Manufacturing', desc: 'IoT integration and supply chain optimization' },
    { name: 'Logistics', desc: 'Route optimization and fleet management' },
    { name: 'SaaS', desc: 'Scalable multi-tenant platforms' },
  ];

  const metrics = [
    { value: '10+', label: 'Enterprise Clients' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '40%', label: 'Avg. Efficiency Gain' },
    { value: '24/7', label: 'Support Available' },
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
              Enterprise
              <br />
              <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
              Scalable, secure, and intelligent systems built for enterprise operations
            </p>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold mb-2">{metric.value}</div>
                <div className="text-white/60">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-32">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Solutions</h2>
            <p className="text-white/60 text-lg">Comprehensive enterprise platforms</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8"
              >
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6">
                  <solution.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                <p className="text-white/60 mb-6">{solution.description}</p>
                <div className="space-y-2">
                  {solution.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-white/60 text-lg">Expertise across multiple sectors</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold mb-2">{industry.name}</h3>
                <p className="text-white/60">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Business Impact</h2>
            <p className="text-white/60 text-lg">Measurable results that matter</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Increased Efficiency',
                desc: 'Average 40% improvement in operational efficiency through automation and optimization',
              },
              {
                title: 'Cost Reduction',
                desc: 'Significant reduction in operational costs through intelligent resource allocation',
              },
              {
                title: 'Enhanced Security',
                desc: 'Enterprise-grade security protecting your data and operations 24/7',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Transform Your Enterprise</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Let's discuss how our enterprise solutions can drive your business forward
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
                  View Products
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
