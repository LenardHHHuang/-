import React from 'react';
import { Question, Option } from '../types';
import { ChevronRight } from 'lucide-react';

interface QuizScreenProps {
  question: Question;
  currentNumber: number;
  totalQuestions: number;
  onAnswer: (optionId: string) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  question,
  currentNumber,
  totalQuestions,
  onAnswer,
}) => {
  const progress = ((currentNumber - 1) / totalQuestions) * 100;

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 overflow-hidden flex flex-col h-[600px] max-h-[85vh]">
      {/* Progress Bar */}
      <div className="h-2 bg-gray-100 w-full">
        <div 
          className="h-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <span className="text-pink-500 font-bold text-sm tracking-widest mb-4">
          QUESTION {currentNumber} / {totalQuestions}
        </span>
        
        <h2 className="text-xl font-bold text-gray-800 mb-8 leading-snug">
          {question.text}
        </h2>

        <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
          {question.options.map((option: Option) => (
            <button
              key={option.id}
              onClick={() => onAnswer(option.id)}
              className="w-full text-left p-4 rounded-xl border border-gray-100 bg-white hover:bg-pink-50 hover:border-pink-200 transition-all duration-200 group active:scale-[0.98] shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                {option.emoji && <span className="text-2xl">{option.emoji}</span>}
                <span className="text-gray-700 font-medium group-hover:text-pink-700">
                  {option.text}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-pink-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
