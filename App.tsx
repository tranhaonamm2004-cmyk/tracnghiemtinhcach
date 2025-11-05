
import React, { useState, useCallback } from 'react';
import { StartScreen } from './components/StartScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { QUESTIONS } from './constants';
import { Scores } from './types';

type GameState = 'start' | 'in_progress' | 'finished';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0,
  });
  const [result, setResult] = useState<string | null>(null);

  const handleStart = useCallback(() => {
    setGameState('in_progress');
  }, []);

  const calculateResult = useCallback((finalScores: Scores): string => {
    let finalResult = '';
    finalResult += finalScores.E > finalScores.I ? 'E' : 'I';
    finalResult += finalScores.S > finalScores.N ? 'S' : 'N';
    finalResult += finalScores.T > finalScores.F ? 'T' : 'F';
    finalResult += finalScores.J > finalScores.P ? 'P' : 'P';
    return finalResult;
  }, []);

  const handleAnswer = useCallback((type: keyof Scores) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const finalResult = calculateResult(newScores);
      setResult(finalResult);
      setGameState('finished');
    }
  }, [scores, currentQuestionIndex, calculateResult]);

  const handleRetake = useCallback(() => {
    setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setCurrentQuestionIndex(0);
    setResult(null);
    setGameState('start');
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case 'in_progress':
        return (
          <QuestionScreen
            question={QUESTIONS[currentQuestionIndex]}
            onAnswer={handleAnswer}
            progress={(currentQuestionIndex / QUESTIONS.length) * 100}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
          />
        );
      case 'finished':
        return result ? <ResultScreen result={result} onRetake={handleRetake} /> : null;
      case 'start':
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
