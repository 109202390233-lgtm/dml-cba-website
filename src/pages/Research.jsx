import React, { useState } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import { Search, Brain, Eye, CheckSquare, AlertTriangle, Lightbulb, ArrowRight, ExternalLink, XCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

const criticalThinkingSteps = [
  {
    icon: Eye,
    title: "Stop and Think",
    description: "Before believing or sharing information, pause. Ask yourself: Does this seem too good to be true? Is it trying to make me feel strong emotions?",
    tips: [
      "Sensational headlines often indicate misleading content",
      "Strong emotional reactions can cloud judgment",
      "If it seems designed to make you angry or scared, be extra cautious"
    ]
  },
  {
    icon: Search,
    title: "Check the Source",
    description: "Look at where the information comes from. Is it a reputable news organization? An expert in the field? Or an unknown website?",
    tips: [
      "Look for 'About Us' pages to learn who's behind a website",
      "Check if the author is a real expert in the subject",
      "Be wary of websites with lots of ads or weird domain names"
    ]
  },
  {
    icon: CheckSquare,
    title: "Verify with Multiple Sources",
    description: "Don't rely on a single source. Check if other reputable news outlets or fact-checking websites report the same information.",
    tips: [
      "Use fact-checking sites like Snopes, FactCheck.org, or PolitiFact",
      "Search for the same story on major news sites",
      "If only one source reports something big, be skeptical"
    ]
  },
  {
    icon: Brain,
    title: "Consider the Evidence",
    description: "Good information is backed by evidence, data, and expert opinions. Look for citations, studies, and verifiable facts.",
    tips: [
      "Claims should include evidence you can verify",
      "Statistics should come from reputable research",
      "Be suspicious of vague claims without specifics"
    ]
  },
  {
    icon: AlertTriangle,
    title: "Watch for Red Flags",
    description: "Learn to spot warning signs of misinformation, including emotional manipulation, lack of dates, and anonymous authors.",
    tips: [
      "No date or author listed",
      "All caps, excessive exclamation marks!!!",
      "Asking you to share before reading"
    ]
  }
];

const practiceExamples = [
  {
    headline: "SCIENTISTS DISCOVER THAT HOMEWORK CAUSES BRAIN DAMAGE!!! SHARE BEFORE IT'S DELETED!!!",
    isFake: true,
    explanation: "Red flags: All caps, excessive punctuation, fear of deletion, and an outrageous claim that would be major news if true."
  },
  {
    headline: "Study from Harvard University finds link between sleep duration and academic performance in teenagers",
    isFake: false,
    explanation: "This is a reasonable headline: it cites a specific source (Harvard), makes a believable claim, and uses professional language."
  },
  {
    headline: "BREAKING: Popular video game company secretly installing surveillance software—your parents don't want you to know!",
    isFake: true,
    explanation: "Red flags: Trying to create conflict ('parents don't want you to know'), vague claims, sensational language."
  },
  {
    headline: "New research suggests limiting screen time before bed may improve sleep quality for teens",
    isFake: false,
    explanation: "This is reasonable: uses careful language ('suggests,' 'may'), makes a specific claim that's testable and reported elsewhere."
  }
];

export default function Research() {
  const [activeExample, setActiveExample] = useState(null);
  const [userGuess, setUserGuess] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleGuess = (guess) => {
    setUserGuess(guess);
    setShowAnswer(true);
  };

  const nextExample = () => {
    setActiveExample(prev => {
      if (prev === null || prev >= practiceExamples.length - 1) {
        return 0;
      }
      return prev + 1;
    });
    setUserGuess(null);
    setShowAnswer(false);
  };

  const currentExample = activeExample !== null ? practiceExamples[activeExample] : null;

  return (
    <div>
      <PageHeader 
        icon={Search}
        title="Research & Critical Thinking"
        subtitle="Learn how to evaluate information, spot misinformation, and think critically online."
        gradient="from-cyan-500 to-blue-600"
      />
      
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Introduction */}
          <motion.div 
            className="mb-16 p-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl border border-cyan-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why Critical Thinking Matters Online</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              The internet is full of information—but not all of it is true. Misinformation, fake news, and 
              scams can spread quickly online. Learning to think critically helps you separate fact from fiction, 
              protect yourself from manipulation, and become a more informed digital citizen.
            </p>
          </motion.div>

          {/* Critical Thinking Steps */}
          <div className="mb-20">
            <motion.h2 
              className="text-3xl font-bold text-slate-900 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              The SIFT Method: How to Evaluate Information
            </motion.h2>
            
            <div className="space-y-6">
              {criticalThinkingSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                          <step.icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-bold text-cyan-600 bg-cyan-100 px-3 py-1 rounded-full">
                            Step {index + 1}
                          </span>
                          <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                        </div>
                        <p className="text-lg text-slate-600 mb-4">{step.description}</p>
                        
                        <div className="bg-slate-50 rounded-2xl p-5">
                          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-amber-500" />
                            Pro Tips:
                          </h4>
                          <ul className="space-y-2">
                            {step.tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-2 text-slate-700">
                                <ArrowRight className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-1" />
                                {tip}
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
          </div>

          {/* Practice Section */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Practice: Spot the Fake!</h2>
            <p className="text-lg text-slate-600 mb-8">
              Can you tell which headlines are real and which are fake? Click to start practicing!
            </p>
            
            {activeExample === null ? (
              <div className="text-center p-12 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl border border-cyan-100">
                <Brain className="w-16 h-16 text-cyan-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Test Your Skills?</h3>
                <p className="text-slate-600 mb-6">
                  We'll show you headlines and you decide if they're trustworthy or suspicious.
                </p>
                <Button 
                  onClick={nextExample}
                  size="lg"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg rounded-2xl"
                >
                  Start Practice
                </Button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
                <div className="p-8 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100">
                  <span className="text-sm font-medium text-slate-500 mb-4 block">
                    Headline {activeExample + 1} of {practiceExamples.length}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">
                    "{currentExample.headline}"
                  </h3>
                </div>
                
                <div className="p-8">
                  {!showAnswer ? (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button 
                        onClick={() => handleGuess(true)}
                        size="lg"
                        variant="outline"
                        className="border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 px-8 py-6 text-lg rounded-2xl"
                      >
                        <CheckCircle className="w-5 h-5 mr-2 text-emerald-600" />
                        Looks Trustworthy
                      </Button>
                      <Button 
                        onClick={() => handleGuess(false)}
                        size="lg"
                        variant="outline"
                        className="border-2 border-red-200 hover:bg-red-50 hover:border-red-300 px-8 py-6 text-lg rounded-2xl"
                      >
                        <XCircle className="w-5 h-5 mr-2 text-red-600" />
                        Seems Suspicious
                      </Button>
                    </div>
                  ) : (
                    <AnimatePresence>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                      >
                        <div className={`p-6 rounded-2xl ${
                          (userGuess === false) === currentExample.isFake 
                            ? 'bg-emerald-50 border border-emerald-200' 
                            : 'bg-red-50 border border-red-200'
                        }`}>
                          <div className="flex items-center gap-3 mb-3">
                            {(userGuess === false) === currentExample.isFake ? (
                              <>
                                <CheckCircle className="w-6 h-6 text-emerald-600" />
                                <span className="font-bold text-emerald-800">Correct!</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-6 h-6 text-red-600" />
                                <span className="font-bold text-red-800">Not quite!</span>
                              </>
                            )}
                          </div>
                          <p className="text-slate-700">
                            This headline is <strong>{currentExample.isFake ? 'SUSPICIOUS/FAKE' : 'TRUSTWORTHY'}</strong>.
                          </p>
                        </div>
                        
                        <div className="p-6 bg-slate-50 rounded-2xl">
                          <h4 className="font-bold text-slate-800 mb-2">Why?</h4>
                          <p className="text-slate-700">{currentExample.explanation}</p>
                        </div>
                        
                        <div className="flex justify-center">
                          <Button 
                            onClick={nextExample}
                            size="lg"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg rounded-2xl"
                          >
                            {activeExample < practiceExamples.length - 1 ? 'Next Headline' : 'Start Over'}
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </Button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Resources */}
          <motion.div 
            className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-6">Fact-Checking Resources</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: "Snopes", url: "snopes.com", desc: "Fact-checking since 1994" },
                { name: "FactCheck.org", url: "factcheck.org", desc: "Nonpartisan fact checking" },
                { name: "MediaWise", url: "poynter.org/mediawise", desc: "Teen fact-checking program" }
              ].map((resource) => (
                <a 
                  key={resource.name}
                  href={`https://${resource.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors group"
                >
                  <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                    {resource.name}
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-slate-300 text-sm">{resource.desc}</p>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}