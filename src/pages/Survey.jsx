import React, { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import {
  ClipboardList,
  CheckCircle,
  XCircle,
  ChevronRight,
  RotateCcw,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";

const questions = [
  {
    id: 1,
    question:
      "If a website asks for your home address, phone number, and school name to sign up, what should you do?",
    options: [
      { text: "Provide all the information since they need it", correct: false },
      {
        text: "Ask a parent or guardian before sharing personal details",
        correct: true,
      },
      { text: "Make up fake information", correct: false },
      {
        text: "Only share your school name since that's not private",
        correct: false,
      },
    ],
    explanation:
      "You should always consult a parent or guardian before sharing personal information online.",
  },
  {
    id: 2,
    question:
      "Someone you don't know messages you online asking to meet in person. What do you do?",
    options: [
      { text: "Agree to meet in a public place", correct: false },
      {
        text: "Never respond or meet strangers online—tell a trusted adult",
        correct: true,
      },
      { text: "Ask them questions first", correct: false },
      {
        text: "Share your social media so they can prove they're real",
        correct: false,
      },
    ],
    explanation:
      "Never meet online strangers and always tell a trusted adult if someone tries to contact you.",
  },
  {
    id: 3,
    question: "What is cyberbullying?",
    options: [
      { text: "Sending mean texts once", correct: false },
      {
        text: "Using technology to repeatedly harm or harass someone",
        correct: true,
      },
      { text: "Getting hacked", correct: false },
      { text: "Playing video games online", correct: false },
    ],
    explanation:
      "Cyberbullying includes any repeated harmful behaviour using technology.",
  },
  {
    id: 4,
    question: "Before sharing a news story online, you should:",
    options: [
      { text: "Share it immediately", correct: false },
      {
        text: "Check if multiple reliable sources report the same story",
        correct: true,
      },
      { text: "Only share if a friend posted it", correct: false },
      { text: "Share with a warning it might be fake", correct: false },
    ],
    explanation: "Always verify the information before posting.",
  },
  {
    id: 5,
    question: "What does COPPA protect?",
    options: [
      { text: "Copyright on the internet", correct: false },
      { text: "Children's privacy online", correct: true },
      { text: "Computer operating systems", correct: false },
      { text: "Online purchases", correct: false },
    ],
    explanation:
      "COPPA protects the privacy of children under 13 online.",
  },
  {
    id: 6,
    question:
      "You find a cool piece of artwork online for a school project. What should you do?",
    options: [
      { text: "Use it without credit", correct: false },
      {
        text: "Credit the artist and check if you're allowed to use it",
        correct: true,
      },
      { text: "Edit it slightly so it's yours", correct: false },
      { text: "Download it because everything is free", correct: false },
    ],
    explanation:
      "Always give credit and check if the work is copyrighted.",
  },
  {
    id: 7,
    question: "What is a strong password?",
    options: [
      { text: "Your name and birthday", correct: false },
      { text: "password123", correct: false },
      {
        text: "A long mix of letters, numbers, and symbols",
        correct: true,
      },
      { text: "Your favourite singer's name", correct: false },
    ],
    explanation:
      "A strong password should be long and contain a mix of characters.",
  },
  {
    id: 8,
    question: "If you see someone being bullied online, you should:",
    options: [
      { text: "Join in", correct: false },
      { text: "Ignore it", correct: false },
      {
        text: "Support the victim and tell a trusted adult",
        correct: true,
      },
      { text: "Fight back against the bully", correct: false },
    ],
    explanation:
      "Reporting and supporting the victim helps stop cyberbullying.",
  },
  {
    id: 9,
    question: "What information should you NEVER share online?",
    options: [
      { text: "Favourite music", correct: false },
      {
        text: "Passwords, home address, financial info",
        correct: true,
      },
      { text: "Movies you like", correct: false },
      { text: "Sports teams you support", correct: false },
    ],
    explanation:
      "Never share private or sensitive personal information.",
  },
  {
    id: 10,
    question: "What is a digital footprint?",
    options: [
      { text: "A computer keyboard", correct: false },
      {
        text: "The trail of data you leave online",
        correct: true,
      },
      { text: "A computer virus", correct: false },
      { text: "A fitness app", correct: false },
    ],
    explanation:
      "Your digital footprint includes everything you post or do online.",
  },
];

export default function Survey() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (selected !== null) return;

    const isCorrect = questions[currentQuestion].options[index].correct;

    setSelected(index);
    setShowExplanation(true);

    setAnswers((prev) => ({
      ...prev,
      [questions[currentQuestion].id]: {
        selected: index,
        correct: isCorrect,
      },
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      saveResults();
      setFinished(true);
    }
  };

  const saveResults = async () => {
    const correct = Object.values(answers).filter((a) => a.correct).length;
    const score = Math.round((correct / questions.length) * 100);

    try {
      await base44.create({
        answers,
        score,
        completed_at: new Date().toISOString(),
      });
    } catch (err) {
      console.error("Error saving results:", err);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setSelected(null);
    setFinished(false);
    setShowExplanation(false);
  };

  const correctAnswers = Object.values(answers).filter((a) => a.correct).length;
  const percentage = Math.round(
    (correctAnswers / questions.length) * 100
  );

  if (finished) {
    return (
      <div>
        <PageHeader
          icon={ClipboardList}
          title="Survey Complete!"
          subtitle="Here are your results"
          gradient="from-orange-500 to-amber-600"
        />

        <section className="py-16 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200"
            >
              <div
                className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center mb-8 ${
                  percentage >= 70
                    ? "bg-emerald-100"
                    : percentage >= 50
                    ? "bg-amber-100"
                    : "bg-red-100"
                }`}
              >
                <Award
                  className={`w-16 h-16 ${
                    percentage >= 70
                      ? "text-emerald-600"
                      : percentage >= 50
                      ? "text-amber-600"
                      : "text-red-600"
                  }`}
                />
              </div>

              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                You scored:
              </h2>

              <p className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-6">
                {correctAnswers}/{questions.length}
              </p>

              <Button
                onClick={resetQuiz}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 text-lg rounded-2xl"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Try Again
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div>
      <PageHeader
        icon={ClipboardList}
        title="Online Rights Survey"
        subtitle="Test your knowledge about staying safe online"
        gradient="from-orange-500 to-amber-600"
      />

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress */}

          <div className="mb-8">
            <div className="flex justify-between text-sm text-slate-600 mb-1">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>
                {Math.round(
                  ((currentQuestion + 1) / questions.length) * 100
                )}
                % complete
              </span>
            </div>

            <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-orange-500"
                animate={{
                  width: `${
                    ((currentQuestion + 1) / questions.length) * 100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="p-8 bg-slate-50 border-b border-slate-200">
                <h2 className="text-2xl font-bold text-slate-900">
                  {q.question}
                </h2>
              </div>

              <div className="p-8 space-y-4">
                {q.options.map((opt, i) => {
                  const isCorrect = opt.correct;
                  const isSelected = selected === i;

                  let classes =
                    "w-full p-5 rounded-2xl border-2 text-left transition-all";

                  if (selected !== null) {
                    if (isCorrect)
                      classes +=
                        " bg-emerald-50 border-emerald-300 text-emerald-800";
                    else if (isSelected)
                      classes += " bg-red-50 border-red-300 text-red-800";
                  } else {
                    classes +=
                      " bg-white border-slate-200 hover:bg-slate-50";
                  }

                  return (
                    <button
                      key={i}
                      className={classes}
                      disabled={selected !== null}
                      onClick={() => handleAnswer(i)}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            selected !== null && isCorrect
                              ? "bg-emerald-500 text-white"
                              : isSelected
                              ? "bg-red-500 text-white"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {selected !== null && isCorrect ? (
                            <CheckCircle />
                          ) : isSelected ? (
                            <XCircle />
                          ) : (
                            <span>{String.fromCharCode(65 + i)}</span>
                          )}
                        </div>

                        <span className="text-lg font-medium">
                          {opt.text}
                        </span>
                      </div>
                    </button>
                  );
                })}

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mt-6 p-6 rounded-2xl bg-indigo-50 border border-indigo-200"
                    >
                      <h3 className="text-indigo-900 font-bold mb-2">
                        Explanation
                      </h3>
                      <p className="text-indigo-800">
                        {q.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {selected !== null && (
                  <div className="mt-6 flex justify-end">
                    <Button
                      onClick={nextQuestion}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 text-lg rounded-2xl"
                    >
                      {currentQuestion === questions.length - 1
                        ? "See Results"
                        : "Next Question"}
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
