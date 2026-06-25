import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'AI', 'Cybersecurity', 'RAG', 'Enterprise Software', 'Product Engineering', 'Innovation'];

  const posts = [
    {
      title: 'Building Enterprise RAG Systems: A Complete Guide',
      excerpt: 'Learn how to build scalable RAG systems for enterprise knowledge management with practical examples and best practices.',
      category: 'RAG',
      date: '2024-03-15',
      readTime: '8 min read',
      slug: 'enterprise-rag-systems',
    },
    {
      title: 'The Future of AI in Cybersecurity',
      excerpt: 'Exploring how artificial intelligence is revolutionizing threat detection and security operations.',
      category: 'Cybersecurity',
      date: '2024-03-10',
      readTime: '6 min read',
      slug: 'ai-cybersecurity-future',
    },
    {
      title: 'Scaling Multi-Agent AI Systems',
      excerpt: 'Best practices for building and scaling enterprise AI agent platforms that handle complex workflows.',
      category: 'AI',
      date: '2024-03-05',
      readTime: '10 min read',
      slug: 'scaling-multi-agent-systems',
    },
    {
      title: 'Modern Product Engineering Practices',
      excerpt: 'How we build products that scale: from architecture decisions to deployment strategies.',
      category: 'Product Engineering',
      date: '2024-02-28',
      readTime: '7 min read',
      slug: 'modern-product-engineering',
    },
    {
      title: 'Implementing Zero-Trust Security Architecture',
      excerpt: 'A practical guide to implementing zero-trust security in modern enterprise environments.',
      category: 'Cybersecurity',
      date: '2024-02-20',
      readTime: '9 min read',
      slug: 'zero-trust-architecture',
    },
    {
      title: 'Innovation Culture in Tech Organizations',
      excerpt: 'Building a culture that fosters innovation and empowers teams to push boundaries.',
      category: 'Innovation',
      date: '2024-02-15',
      readTime: '5 min read',
      slug: 'innovation-culture',
    },
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              Blog &
              <br />
              <span className="text-gradient">Research</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
              Insights on AI, cybersecurity, and enterprise technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="pb-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="glass rounded-2xl p-6 mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none pl-12 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-white text-black'
                    : 'glass glass-hover'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="pb-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-lg">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    <div className="glass rounded-3xl p-8 h-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 glass rounded-full text-sm font-medium">
                            {post.category}
                          </span>
                          <span className="text-sm text-white/40">{post.readTime}</span>
                        </div>

                        <h2 className="text-2xl font-bold mb-3 group-hover:text-white/90 transition-colors">
                          {post.title}
                        </h2>
                        
                        <p className="text-white/60 mb-6 line-clamp-3">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-white/40">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </div>
                          
                          <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                            Read More
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
