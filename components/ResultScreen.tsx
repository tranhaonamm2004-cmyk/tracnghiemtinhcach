import React, { useState, useEffect } from 'react';
import { getMbtiDescription } from '../services/geminiService';
import { PERSONALITY_TYPES } from '../constants';
import { Spinner } from './Spinner';

interface ResultScreenProps {
  result: string;
  onRetake: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRetake }) => {
  const [description, setDescription] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDescription = async () => {
      setLoading(true);
      const desc = await getMbtiDescription(result);
      setDescription(desc);
      setLoading(false);
    };
    fetchDescription();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  const formatDescription = (text: string) => {
    // Split by newline, but keep paragraphs separated by multiple newlines
    return text.split(/\n\s*\n/).map((paragraph, pIndex) => {
      const lines = paragraph.split('\n');
      return (
        <div key={pIndex} className="mb-4 last:mb-0">
          {lines.map((line, lIndex) => {
            if (line.startsWith('**') && line.endsWith('**')) {
              // FIX: Replaced 'replaceAll' with 'replace' using a global regex for broader compatibility.
              return <h3 key={`${pIndex}-${lIndex}`} className="text-xl font-bold text-cyan-400 mt-6 mb-3">{line.replace(/\*\*/g, '')}</h3>;
            }
            if (line.startsWith('### ')) {
              return <h4 key={`${pIndex}-${lIndex}`} className="text-lg font-semibold text-teal-300 mt-4 mb-2">{line.substring(4)}</h4>;
            }
            if (line.startsWith('* ')) {
              return <li key={`${pIndex}-${lIndex}`} className="ml-5 list-disc text-slate-300 mb-1">{line.substring(2)}</li>;
            }
            // A regular line of text within a paragraph
            return <p key={`${pIndex}-${lIndex}`} className="text-slate-300 leading-relaxed">{line}</p>;
          })}
        </div>
      );
    });
  };

  const personality = PERSONALITY_TYPES[result] || { title: 'Không xác định' };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10 w-full animate-fade-in">
      <h2 className="text-xl font-semibold text-center text-slate-300 mb-4">Tuyệt vời! Dựa trên câu trả lời của bạn, đây là bức chân dung về bạn:</h2>
      <div className="text-center mb-8">
          <p className="text-6xl font-extrabold text-cyan-400 mb-1 leading-none">{result}</p>
          <p className="text-2xl font-semibold text-slate-400">{personality.title}</p>
      </div>
      
      <div className="bg-slate-900/50 p-6 rounded-lg max-h-[50vh] overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[200px]">
            <Spinner />
            <p className="mt-4 text-slate-400 text-center">Đang phân tích và phác họa bức chân dung tính cách của bạn...</p>
          </div>
        ) : (
          <article className="prose prose-invert max-w-none">
            {formatDescription(description)}
          </article>
        )}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={onRetake}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-cyan-300"
        >
          Làm lại bài test
        </button>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-in-out forwards; }
        
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0,0,0,0.2);
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #4A5568; /* slate-600 */
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #2D3748; /* slate-700 */
        }
      `}</style>
    </div>
  );
};