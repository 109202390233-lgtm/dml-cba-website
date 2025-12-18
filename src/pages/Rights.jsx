import React from 'react';
import PageHeader from '@/components/shared/PageHeader';
import { Shield, Lock, MessageSquare, Eye, UserX, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const rights = [
  {
    icon: Lock,
    title: "Right to Privacy",
    description: "You have the right to keep your personal information private. Websites and apps cannot collect your data without your (or your parents') consent if you're under 13, and you can ask companies to delete your data.",
    examples: [
      "Your photos and messages should stay private",
      "Apps need permission to access your camera or location",
      "You can request companies delete your personal data"
    ],
    color: "bg-indigo-500"
  },
  {
    icon: MessageSquare,
    title: "Right to Free Expression",
    description: "You have the right to express your opinions online, share your creativity, and participate in conversations. This includes writing, creating art, making videos, and more.",
    examples: [
      "Sharing your opinions on social media",
      "Creating and posting your own content",
      "Participating in online discussions and forums"
    ],
    color: "bg-violet-500"
  },
  {
    icon: Eye,
    title: "Right to Access Information",
    description: "You have the right to access information online for education, entertainment, and personal growth. The internet should be a place where you can learn and explore safely.",
    examples: [
      "Using the internet for school research",
      "Accessing educational websites and videos",
      "Learning new skills through online resources"
    ],
    color: "bg-emerald-500"
  },
  {
    icon: UserX,
    title: "Right to be Protected from Harm",
    description: "You have the right to be safe from cyberbullying, harassment, and harmful content. Adults and platforms have a responsibility to protect you from online dangers.",
    examples: [
      "Reporting and blocking cyberbullies",
      "Platforms removing harmful content",
      "Adults taking action when you report concerns"
    ],
    color: "bg-rose-500"
  },
  {
    icon: FileText,
    title: "Right to Be Informed",
    description: "You have the right to understand how platforms use your data, what cookies are, and what you're agreeing to when you sign up for services.",
    examples: [
      "Clear explanations of privacy policies",
      "Understanding what data apps collect",
      "Knowing how algorithms affect what you see"
    ],
    color: "bg-orange-500"
  }
];

export default function Rights() {
  return (
    <div>
      <PageHeader 
        icon={Shield}
        title="Your Rights as a Teenager Online"
        subtitle="Understanding your digital rights is the first step to protecting yourself and making the most of the internet."
      />
      
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <motion.div 
            className="mb-16 p-8 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-3xl border border-indigo-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why Do Digital Rights Matter?</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              Just like you have rights in the real world, you also have rights in the digital world. 
              These rights protect your privacy, your freedom to express yourself, and your safety. 
              Knowing your rights helps you recognize when they're being violated and empowers you to take action.
            </p>
          </motion.div>

          {/* Rights List */}
          <div className="space-y-8">
            {rights.map((right, index) => (
              <motion.div
                key={right.title}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="p-8">
                  <div className="flex items-start gap-6">
                    <div className={`p-4 rounded-2xl ${right.color} shadow-lg flex-shrink-0`}>
                      <right.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">{right.title}</h3>
                      <p className="text-lg text-slate-600 leading-relaxed mb-6">{right.description}</p>
                      
                      <div className="bg-slate-50 rounded-2xl p-6">
                        <h4 className="font-semibold text-slate-800 mb-3">Examples:</h4>
                        <ul className="space-y-2">
                          {right.examples.map((example, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-700">{example}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div 
            className="mt-16 text-center p-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4">Remember: Your Rights Are Important!</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              If you ever feel like your rights are being violated online, don't hesitate to speak up. 
              Talk to a trusted adult, report the issue to the platform, or seek help from organizations that protect young people online.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}