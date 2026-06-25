import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Lightbulb, ArrowRight } from 'lucide-react';

export default function CareersPage() {
  const openRoles = [
    {
      title: 'Senior Full-Stack Engineer',
      type: 'Full-time',
      location: 'Remote',
      department: 'Engineering',
    },
    {
      title: 'AI/ML Engineer',
      type: 'Full-time',
      location: 'Remote',
      department: 'Engineering',
    },
    {
      title: 'Product Designer',
      type: 'Full-time',
      location: 'Remote',
      department: 'Design',
    },
    {
      title: 'DevOps Engineer',
      type: 'Full-time',
      location: 'Remote',
      department: 'Engineering',
    },
    {
      title: 'Frontend Developer Intern',
      type: 'Internship',
      location: 'Remote',
      department: 'Engineering',
    },
    {
      title: 'Backend Developer Intern',
      type: 'Internship',
      location: 'Remote',
      department: 'Engineering',
    },
  ];

  const benefits = [
    'Competitive Salary',
    'Remote Work',
    'Flexible Hours',
    'Learning Budget',
    'Health Insurance',
    'Team Events',
    'Latest Equipment',
    'Career Growth',
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      desc: 'Push boundaries and explore new technologies',
    },
    {
      icon: Users,
      title: 'Collaboration',
      desc: 'Work with talented people who inspire you',
    },
    {
      icon: Briefcase,
      title: 'Growth',
      desc: 'Continuous learning and career development',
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
              Join
              <br />
              <span className="text-gradient">Our Team</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
              Build the future of technology with innovators and creators
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Culture</h2>
            <p className="text-white/60 text-lg">What makes us different</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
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
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-white/60">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Open Positions</h2>
            <p className="text-white/60 text-lg">Find your next opportunity</p>
          </motion.div>

          <div className="space-y-4">
            {openRoles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 8 }}
                className="glass rounded-2xl p-6 cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-white/90 transition-colors">
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-white/60">
                      <span className="px-3 py-1 glass rounded-full">{role.type}</span>
                      <span className="px-3 py-1 glass rounded-full">{role.location}</span>
                      <span className="px-3 py-1 glass rounded-full">{role.department}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                    Apply Now
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 border-y border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Benefits & Perks</h2>
            <p className="text-white/60 text-lg">We take care of our team</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <p className="font-medium">{benefit}</p>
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
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Don't See a Fit?</h2>
              <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                We're always looking for talented people. Send us your resume and let's talk.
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
