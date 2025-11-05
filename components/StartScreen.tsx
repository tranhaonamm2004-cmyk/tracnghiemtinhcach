import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 sm:p-12 text-center animate-fade-in">
      <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-4">
        CHÚ PHƯƠNG XIN TĂNG LƯƠNG
      </h1>
      <p className="text-slate-300 text-lg mb-8">
        Trả lời một loạt câu hỏi để khám phá loại tính cách MBTI (Myers-Briggs) của bạn và hiểu rõ hơn về bản thân.
      </p>
      <button
        onClick={onStart}
        className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-10 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-cyan-300"
      >
        Bắt đầu
      </button>
    </div>
  );
};