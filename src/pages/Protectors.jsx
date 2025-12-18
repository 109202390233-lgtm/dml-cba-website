import React from 'react';
import PageHeader from '@/components/shared/PageHeader';
import { Users, Building, Scale, Globe, Phone, Shield, ExternalLink, BookOpen, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';

const organizations = [
  {
    name: "UNICEF",
    description: "The United Nations Children's Fund works globally to protect children's rights, including their digital rights. They advocate for child-safe online environments.",
    website: "unicef.org",
    icon: Globe,
    color: "bg-cyan-500"
  },
  {
    name: "National Center for Missing & Exploited Children (NCMEC)",
    description: "Operates the CyberTipline where you can report online exploitation. They work to protect children from online predators and harmful content.",
    website: "missingkids.org",
    icon: Shield,
    color: "bg-indigo-500"
  },
  {
    name: "Internet Watch Foundation",
    description: "Works to remove child sexual abuse imagery from the internet. You can report illegal content to them anonymously.",
    website: "iwf.org.uk",
    icon: Building,
    color: "bg-violet-500"
  },
  {
    name: "Childnet International",
    description: "Provides resources to help young people stay safe online. They create educational materials and campaigns about internet safety.",
    website: "childnet.com",
    icon: BookOpen,
    color: "bg-emerald-500"
  },
  {
    name: "Family Online Safety Institute (FOSI)",
    description: "Works with tech companies to make the internet safer for families. They promote digital citizenship and online safety education.",
    website: "fosi.org",
    icon: Users,
    color: "bg-orange-500"
  }
];

const laws = [
  {
    name: "COPPA (Children's Online Privacy Protection Act)",
    region: "USA",
    description: "Protects the privacy of children under 13 by requiring websites to get parental consent before collecting their data.",
    icon: Scale
  },
  {
    name: "GDPR (General Data Protection Regulation)",
    region: "European Union",
    description: "Gives you the right to know what data companies collect about you, and the right to have it deleted. Includes special protections for minors.",
    icon: Landmark
  },
  {
    name: "Children's Code / Age Appropriate Design Code",
    region: "UK",
    description: "Requires online services to provide default privacy settings and protections for users under 18.",
    icon: Shield
  }
];

export default function Protectors() {
  return (
    <div>
      <PageHeader 
        icon={Users}
        title="Who Protects Your Rights?"
        subtitle="Many organizations and laws exist to protect young people online. Here's who's looking out for you."
        gradient="from-emerald-500 to-teal-600"
      />
      
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <motion.div 
            className="mb-16 p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">You're Not Alone</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              Around the world, governments, organizations, and advocates are working to make the internet 
              a safer place for young people. If you ever need help or want to report something concerning, 
              these resources are here for you.
            </p>
          </motion.div>

          {/* Organizations Section */}
          <div className="mb-20">
            <motion.h2 
              className="text-3xl font-bold text-slate-900 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Organizations Protecting You
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {organizations.map((org, index) => (
                <motion.div
                  key={org.name}
                  className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-2xl ${org.color} shadow-lg flex-shrink-0`}>
                      <org.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{org.name}</h3>
                      <a 
                        href={`https://${org.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                      >
                        {org.website}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <p className="text-slate-600">{org.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Laws Section */}
          <div className="mb-16">
            <motion.h2 
              className="text-3xl font-bold text-slate-900 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Laws That Protect You
            </motion.h2>
            
            <div className="space-y-6">
              {laws.map((law, index) => (
                <motion.div
                  key={law.name}
                  className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-6">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 shadow-lg flex-shrink-0">
                      <law.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-xl font-bold text-slate-900">{law.name}</h3>
                        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                          {law.region}
                        </span>
                      </div>
                      <p className="text-lg text-slate-600">{law.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Emergency Resources */}
          <motion.div 
            className="p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl border border-red-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-red-500 shadow-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Need Help Now?</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-2">CyberTipline</h3>
                <p className="text-slate-600 mb-3">Report online exploitation of children</p>
                <a 
                  href="https://report.cybertip.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                >
                  report.cybertip.org <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-2">Crisis Text Line</h3>
                <p className="text-slate-600 mb-3">Text HOME to 741741 for free 24/7 support</p>
                <span className="text-slate-800 font-mono font-bold text-lg">741741</span>
              </div>
            </div>
            
            <p className="mt-6 text-slate-700 text-center">
              <strong>Remember:</strong> If you're ever in immediate danger, contact your local emergency services.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}