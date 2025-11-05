
import React, { useState, useEffect } from 'react';
import { Question, Scores } from '../types';
import { ProgressBar } from './ProgressBar';

interface QuestionScreenProps {
  question: Question;
  onAnswer: (type: keyof Scores) => void;
  progress: number;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionScreen: React.FC<QuestionScreenProps> = ({ question, onAnswer, progress, questionNumber, totalQuestions }) => {
  const [fade, setFade] = useState('in');

  useEffect(() => {
    setFade('in');
  }, [question]);

  const handleOptionClick = (type: keyof Scores) => {
    setFade('out');
    setTimeout(() => {
      onAnswer(type);
    }, 300); // Wait for fade-out animation to complete
  };

  const fadeClass = fade === 'in' ? 'animate-fade-in-up' : 'animate-fade-out-down';

  return (
    <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10 w-full">
      <ProgressBar progress={progress} />
      <p className="text-center text-slate-400 mb-6 font-medium">Câu {questionNumber} / {totalQuestions}</p>
      
      <div className={`transition-opacity duration-300 ${fadeClass}`}>
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-8 text-slate-100 min-h-[96px] sm:min-h-[72px] flex items-center justify-center">
          {question.text}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(option.type)}
              className="bg-slate-700 hover:bg-cyan-600/50 border-2 border-slate-600 hover:border-cyan-500 text-slate-200 font-medium py-6 px-4 rounded-lg text-lg transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-out-down {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
        .animate-fade-out-down { animation: fade-out-down 0.3s ease-in forwards; }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-in-out; }
      `}</style>
    </div>
  );
};
