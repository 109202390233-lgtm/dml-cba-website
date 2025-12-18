import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Shield, Heart, Users, ClipboardList, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const topics = [
  {
    title: "Your Rights as a Teenager Online",
    description: "Discover the digital rights you have and how they protect your privacy, expression, and safety online.",
    icon: Shield,
    color: "from-indigo-500 to-violet-600",
    bgColor: "bg-indigo-50",
    page: "Rights"
  },
  {
    title: "Online Responsibilities",
    description: "Learn what it means to be a responsible digital citizen and how your actions affect others.",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-50",
    page: "Responsibilities"
  },
  {
    title: "Who Protects Your Rights?",
    description: "Meet the organizations and laws working to keep you safe in the digital world.",
    icon: Users,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    page: "Protectors"
  },
  {
    title: "Online Rights Survey",
    description: "Test your knowledge about online safety and digital rights with our interactive quiz.",
    icon: ClipboardList,
    color: "from-orange-500 to-amber-600",
    bgColor: "bg-orange-50",
    page: "Survey"
  },
  {
    title: "Research & Critical Thinking",
    description: "Develop skills to evaluate information, spot misinformation, and think critically online.",
    icon: Search,
    color: "from-cyan-500 to-blue-600",
    bgColor: "bg-cyan-50",
    page: "Research"
  }
];

export default function TopicsGrid() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-indigo-600 font-semibold text-sm tracking-wider uppercase">Learn & Explore</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
            What Would You Like to Know?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose a topic to start your journey toward becoming a smarter, safer digital citizen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={createPageUrl(topic.page)}>
                <div className={`group relative h-full p-8 rounded-3xl ${topic.bgColor} border border-transparent hover:border-slate-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden`}>
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.color} shadow-lg mb-6`}>
                    <topic.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-700 transition-colors">
                    {topic.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center text-indigo-600 font-semibold group-hover:text-indigo-700">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}