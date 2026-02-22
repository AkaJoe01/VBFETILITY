"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

type Question = {
  id: string;
  question: string;
  options: { label: string; score: number }[];
};

const questions: Question[] = [
  {
    id: "q1",
    question: "How long have you been actively trying to conceive?",
    options: [
      { label: "Less than 6 months", score: 1 },
      { label: "6 to 12 months", score: 2 },
      { label: "1 to 2 years", score: 3 },
      { label: "Over 2 years", score: 4 },
    ]
  },
  {
    id: "q2",
    question: "What is your age range?",
    options: [
      { label: "Under 30", score: 1 },
      { label: "30 to 34", score: 2 },
      { label: "35 to 39", score: 4 },
      { label: "40 or older", score: 5 },
    ]
  },
  {
    id: "q3",
    question: "Have you or your partner previously been diagnosed with any fertility-related conditions? (e.g., PCOS, Endometriosis, Low sperm count)",
    options: [
      { label: "No known conditions", score: 0 },
      { label: "Yes, female factor", score: 4 },
      { label: "Yes, male factor", score: 4 },
      { label: "Yes, both", score: 5 },
    ]
  }
];

export default function InteractiveQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const animateTransition = (callback: () => void) => {
    if (!containerRef.current) return;
    
    gsap.to(containerRef.current, {
      opacity: 0,
      x: -20,
      duration: 0.3,
      onComplete: () => {
        callback();
        gsap.fromTo(containerRef.current, 
          { opacity: 0, x: 20 }, 
          { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
        );
      }
    });
  };

  const handleOptionSelect = (score: number) => {
    const qId = questions[currentStep].id;
    setAnswers(prev => ({ ...prev, [qId]: score }));

    animateTransition(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    });
  };

  const restartQuiz = () => {
    animateTransition(() => {
      setCurrentStep(0);
      setAnswers({});
      setIsFinished(false);
    });
  };

  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
    
    if (totalScore <= 3) return {
      title: "Keep Trying Naturally",
      message: "Based on your inputs, you are in a low-risk category. Continue trying naturally for a few more months, but feel free to schedule a baseline checkup.",
      color: "bg-green-50 text-green-800"
    };
    if (totalScore <= 8) return {
      title: "Recommended Consultation",
      message: "It may be time to consult with a fertility specialist to rule out any underlying issues. Early testing can provide peace of mind and clear next steps.",
      color: "bg-blue-50 text-blue-800"
    };
    return {
      title: "Strongly Advise Evaluation",
      message: "Given your answers, we highly recommend scheduling a comprehensive fertility evaluation. Time is an important factor, and our specialists can help.",
      color: "bg-purple-50 text-purple-800"
    };
  };

  if (isFinished) {
    const result = calculateResult();
    
    return (
      <div ref={containerRef} className="w-full max-w-2xl mx-auto">
        <div className={`p-8 rounded-3xl border border-gray-100 shadow-xl ${result.color}`}>
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-16 h-16 opacity-80" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-center">
            {result.title}
          </h3>
          <p className="text-lg opacity-90 text-center mb-8 leading-relaxed">
            {result.message}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/book-appointment" className="bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all text-center flex items-center justify-center">
              Book a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <button onClick={restartQuiz} className="bg-transparent border border-current opacity-70 hover:opacity-100 px-6 py-3 rounded-xl font-semibold transition-all text-center flex items-center justify-center">
              <RotateCcw className="w-4 h-4 mr-2" />
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentStep];

  return (
    <div className="w-full max-w-2xl mx-auto">
      
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 font-medium mb-2">
          <span>Question {currentStep + 1} of {questions.length}</span>
          <span>{Math.round(((currentStep) / questions.length) * 100)}% Completed</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div ref={containerRef} className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100">
        <h3 className="text-2xl font-heading text-blue-900 mb-8 leading-tight">
          {currentQ.question}
        </h3>
        
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionSelect(option.score)}
              className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 font-medium transition-all group flex justify-between items-center"
            >
              <span>{option.label}</span>
              <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-blue-500 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
