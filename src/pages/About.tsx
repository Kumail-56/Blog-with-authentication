import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PenSquare, Users, BookOpen, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

export default function About() {
  const features = [
    { Icon: PenSquare, title: 'Write & Publish', desc: 'Create beautiful articles with our rich text editor. Markdown support, live preview, and auto-save drafts.' },
    { Icon: BookOpen, title: 'Read & Discover', desc: 'Explore thousands of articles across categories. Search, filter, and find exactly what interests you.' },
    { Icon: Users, title: 'Community', desc: 'Engage with writers through comments, likes, and bookmarks. Follow your favorite authors.' },
    { Icon: TrendingUp, title: 'Grow Your Audience', desc: 'Track your reach with detailed analytics. See views, likes, and reader engagement.' },
  ];

  return (
    <div>
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-content text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" /> Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-ink-900 dark:text-white mb-6 text-balance">
              We're building the future of <span className="gradient-text">online publishing</span>
            </h1>
            <p className="text-lg text-ink-500 dark:text-ink-400 leading-relaxed">
              Inkwell was born from a simple idea: that everyone has a story worth sharing. We've created a platform where writers can focus on what matters — their words — while we handle the rest.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container-content py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-surface p-6"
            >
              <div className="h-12 w-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mb-4">
                <f.Icon className="h-6 w-6 text-brand-500" />
              </div>
              <h3 className="text-lg font-bold text-ink-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-content py-12">
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center">
          {[
            { value: '50K+', label: 'Writers' },
            { value: '12K+', label: 'Articles' },
            { value: '2M+', label: 'Monthly Readers' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-ink-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-content py-12">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-8 sm:p-12 text-center">
          <div className="absolute inset-0 gradient-brand opacity-90" />
          <div className="relative z-10 text-white max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to start writing?</h2>
            <p className="text-white/80 mb-6">Join thousands of writers who share their stories on Inkwell.</p>
            <Link to="/signup" className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-xl font-medium hover:bg-white/90 transition-colors">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
