import React from 'react';
import PageHeader from '@/components/shared/PageHeader';
import { Heart, Users, MessageCircle, Camera, ThumbsUp, AlertTriangle, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const responsibilities = [
  {
    icon: Users,
    title: "Treat Others with Respect",
    description: "Just like in real life, treat everyone online with kindness and respect. Remember there's a real person behind every screen.",
    dos: [
      "Think before you post or comment",
      "Stand up against cyberbullying",
      "Respect different opinions"
    ],
    donts: [
      "Spread rumors or gossip",
      "Make hurtful comments",
      "Participate in pile-ons or cancel culture"
    ]
  },
  {
    icon: Camera,
    title: "Respect Others' Privacy",
    description: "Don't share others' personal information, photos, or private conversations without their permission.",
    dos: [
      "Ask before sharing someone's photo",
      "Keep private conversations private",
      "Respect people's boundaries"
    ],
    donts: [
      "Share screenshots of private chats",
      "Tag people in embarrassing photos",
      "Reveal personal info about others"
    ]
  },
  {
    icon: BookOpen,
    title: "Share Accurate Information",
    description: "With great power comes great responsibility. Help stop the spread of misinformation by checking facts before sharing.",
    dos: [
      "Verify information before sharing",
      "Use credible sources",
      "Correct yourself if you share something wrong"
    ],
    donts: [
      "Share news without checking the source",
      "Spread unverified rumors",
      "Create or share fake content"
    ]
  },
  {
    icon: ThumbsUp,
    title: "Give Credit Where It's Due",
    description: "When you use someone else's work—art, music, writing, or ideas—give them credit. Plagiarism is wrong both offline and online.",
    dos: [
      "Credit original creators",
      "Ask permission to use others' work",
      "Share links to original content"
    ],
    donts: [
      "Copy and paste without credit",
      "Claim others' work as your own",
      "Download copyrighted content illegally"
    ]
  },
  {
    icon: AlertTriangle,
    title: "Report Harmful Content",
    description: "When you see something wrong—bullying, illegal content, or dangerous behavior—report it. You could help protect someone.",
    dos: [
      "Use platform reporting features",
      "Tell a trusted adult about serious issues",
      "Support friends who are being targeted"
    ],
    donts: [
      "Ignore harassment of others",
      "Engage with trolls or harassers",
      "Take matters into your own hands"
    ]
  }
];

export default function Responsibilities() {
  return (
    <div>
      <PageHeader 
        icon={Heart}
        title="Online Responsibilities"
        subtitle="Being a good digital citizen means understanding that with digital rights come digital responsibilities."
        gradient="from-rose-500 to-pink-600"
      />
      
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <motion.div 
            className="mb-16 p-8 bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl border border-rose-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">What is Digital Citizenship?</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              Digital citizenship is about using technology responsibly and ethically. 
              It's understanding that your actions online have real consequences for yourself and others. 
              Being a good digital citizen means contributing positively to online communities.
            </p>
          </motion.div>

          {/* Responsibilities Grid */}
          <div className="space-y-10">
            {responsibilities.map((resp, index) => (
              <motion.div
                key={resp.title}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="p-8">
                  <div className="flex items-start gap-6 mb-8">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg flex-shrink-0">
                      <resp.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{resp.title}</h3>
                      <p className="text-lg text-slate-600">{resp.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                      <h4 className="font-bold text-emerald-800 mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm">✓</span>
                        Do
                      </h4>
                      <ul className="space-y-3">
                        {resp.dos.map((item, i) => (
                          <li key={i} className="text-slate-700 flex items-start gap-2">
                            <span className="text-emerald-500 mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                      <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-sm">✕</span>
                        Don't
                      </h4>
                      <ul className="space-y-3">
                        {resp.donts.map((item, i) => (
                          <li key={i} className="text-slate-700 flex items-start gap-2">
                            <span className="text-red-500 mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Quote */}
          <motion.div 
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block p-8 bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl">
              <p className="text-2xl font-medium text-slate-700 italic">
                "In the digital world, your character is defined by how you treat others when no one's watching."
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}