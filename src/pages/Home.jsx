import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import TopicsGrid from '@/components/home/TopicsGrid';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TopicsGrid />
      
      {/* Quote Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Quote className="w-16 h-16 text-white/30 mx-auto mb-6" />
            <blockquote className="text-3xl md:text-4xl font-medium text-white leading-relaxed mb-8">
              "The internet is a powerful tool. Learning to use it wisely gives you the power to shape your future."
            </blockquote>
            <div className="flex items-center justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-orange-400 fill-orange-400" />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: "95%", label: "of teens are online daily" },
              { value: "70%", label: "have experienced cyberbullying" },
              { value: "87%", label: "don't know their digital rights" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-8 bg-white rounded-3xl shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <p className="text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}