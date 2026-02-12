import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { AppStep, AnalysisResult } from './types';
import { QUESTIONS } from './constants';
import { analyzePurity } from './services/geminiService';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (optionId: string) => {
    const questionId = QUESTIONS[currentQuestionIndex].id;
    const newAnswers = { ...answers, [questionId]: optionId };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
      }, 250); // Small delay for visual feedback
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = async (finalAnswers: Record<number, string>) => {
    setStep('analyzing');
    try {
      const analysis = await analyzePurity(QUESTIONS, finalAnswers);
      setResult(analysis);
      setStep('result');
    } catch (error) {
      console.error("Failed to analyze", error);
      // Fallback or error state
      setStep('welcome');
    }
  };

  const handleRetry = () => {
    setStep('welcome');
    setResult(null);
    setAnswers({});
    setCurrentQuestionIndex(0);
  };

  // Preload images or styles if necessary
  useEffect(() => {
    // Add custom animation styles to head
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
      }
      .animate-blob {
        animation: blob 7s infinite;
      }
      .animation-delay-2000 {
        animation-delay: 2s;
      }
      .animation-delay-4000 {
        animation-delay: 4s;
      }
      .custom-scrollbar::-webkit-scrollbar {
        width: 4px;
      }
      .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #FBCFE8;
        border-radius: 4px;
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .animate-fade-in {
        animation: fadeIn 0.3s ease-in-out;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <Layout>
      {step === 'welcome' && (
        <div className="animate-fade-in">
          <WelcomeScreen onStart={handleStart} />
        </div>
      )}

      {step === 'quiz' && (
        <div className="animate-fade-in">
          <QuizScreen 
            question={QUESTIONS[currentQuestionIndex]}
            currentNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        </div>
      )}

      {step === 'analyzing' && (
        <div className="flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 h-64 animate-fade-in">
          <Loader2 className="w-12 h-12 text-pink-500 animate-spin mb-4" />
          <p className="text-gray-600 font-medium text-lg animate-pulse">
            AI 正在潜入你的内心...
          </p>
          <p className="text-gray-400 text-sm mt-2">
            分析性格成分中...
          </p>
        </div>
      )}

      {step === 'result' && (
        <div className="animate-fade-in">
          <ResultScreen result={result} onRetry={handleRetry} />
        </div>
      )}
    </Layout>
  );
};

export default App;
