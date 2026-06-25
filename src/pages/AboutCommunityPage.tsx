import { motion } from 'framer-motion';
import { ArrowRight, Users, Rocket, Brain, Target, Globe, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutCommunityPage() {
  const milestones = [
    { year: '2020', title: 'Foundation', desc: 'Zplore community established' },
    { year: '2021', title: 'Growth', desc: 'Reached 50+ active members' },
    { year: '2022', title: 'Expansion', desc: 'Launched Zeus product division' },
    { year: '2023', title: 'Scale', desc: 'Delivered 30+ enterprise projects' },
    { year: '2024', title: 'Innovation', desc: '100+ community members' },
    { year: '2025', title: 'Future', desc: 'Global expansion initiative' },
  ];

  const values = [
    {
      icon: Brain,
      title: 'Innovation First',
      desc: 'We prioritize cutting-edge technology and creative problem-solving',
    },
    {
      icon: Users,
      title: 'Collaborative Spirit',
      desc: 'Building together creates stronger solutions and lasting impact',
    },
    {
      icon: Target,
      title: 'Excellence Driven',
      desc: 'We deliver enterprise-grade quality in everything we create',
    },
    {
      icon: Globe,
      title: 'Global Mindset',
      desc: 'Thinking globally while acting locally for maximum reach',
    },
  ];

  const programs = [
    {
      title: 'Hackathons',
      desc: 'Regular coding competitions and innovation challenges',
      icon: Rocket,
    },
    {
      title: 'Learning Programs',
      desc: 'Workshops and training on emerging technologies',
      icon: Lightbulb,
    },
    {
      title: 'Research Projects',
      desc: 'Collaborative research in AI, security, and more',
      icon: Brain,
    },
    {
      title: 'Startup Incubation',
      desc: 'Supporting founders in building their ventures',
      icon: Target,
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
              About the
              <br />
              <span className="text-gradient">Zplore Community</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
              An innovation ecosystem where builders, developers, and visionaries collaborate to shape the future of technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12"
            >
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To empower builders and innovators with the resources, community, and platform they need to transform groundbreaking ideas into impactful technology solutions that solve real-world problems.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12"
            >
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To become the world's leading innovation ecosystem where technology creators collaborate, learn, and build enterprise-grade solutions that drive digital transformation across industries.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Journey</h2>
            <p className="text-white/60 text-lg">Evolution of innovation and growth</p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="text-3xl font-bold mb-2">{milestone.year}</div>
                <div className="text-lg font-semibold mb-2">{milestone.title}</div>
                <div className="text-sm text-white/60">{milestone.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Values</h2>
            <p className="text-white/60 text-lg">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-white/60">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Programs */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Community Programs</h2>
            <p className="text-white/60 text-lg">Opportunities to learn, build, and grow together</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-12 hover:scale-105 transition-transform duration-300"
              >
                <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center mb-6">
                  <program.icon className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold mb-4">{program.title}</h3>
                <p className="text-white/60 text-lg">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Network Impact */}
      <section className="py-32 relative">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="glass rounded-3xl p-12 md:p-20">
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-bold mb-4">100+</div>
                <div className="text-white/60">Active Builders</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="text-5xl font-bold mb-4">50+</div>
                <div className="text-white/60">Projects Launched</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-5xl font-bold mb-4">15+</div>
                <div className="text-white/60">Startups Incubated</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Join Our Network</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                Connect with brilliant minds, explore your ideas, and build the future with us
              </p>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
