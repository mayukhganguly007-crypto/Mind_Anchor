
import React, { useState, useEffect, useCallback } from 'react';

interface PatternMemoryProps {
  onComplete: (score: number) => void;
}

const GRID_SIZE = 4;
const INITIAL_TILES = 3;

export const PatternMemory: React.FC<PatternMemoryProps> = ({ onComplete }) => {
  const [level, setLevel] = useState(1);
  const [tilesToShow, setTilesToShow] = useState(INITIAL_TILES);
  const [activePattern, setActivePattern] = useState<number[]>([]);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [gameState, setGameState] = useState<'idle' | 'showing' | 'playing' | 'result'>('idle');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const generatePattern = useCallback(() => {
    const newPattern: number[] = [];
    const count = tilesToShow;
    while (newPattern.length < count) {
      const pos = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
      if (!newPattern.includes(pos)) {
        newPattern.push(pos);
      }
    }
    setActivePattern(newPattern);
    setUserPattern([]);
    setGameState('showing');
    
    setTimeout(() => {
      setGameState('playing');
    }, 1500 + (level * 200));
  }, [level, tilesToShow]);

  const handleTileClick = (index: number) => {
    if (gameState !== 'playing' || userPattern.includes(index)) return;

    const newUserPattern = [...userPattern, index];
    setUserPattern(newUserPattern);

    if (newUserPattern.length === activePattern.length) {
      const correct = activePattern.every(val => newUserPattern.includes(val));
      setIsCorrect(correct);
      setGameState('result');
      
      if (correct) {
        setTimeout(() => {
          setLevel(prev => prev + 1);
          setTilesToShow(prev => prev + (level % 2 === 0 ? 1 : 0));
          setGameState('idle');
        }, 1500);
      } else {
        onComplete(level);
      }
    }
  };

  return (
    <div className="flex flex-col items-center max-w-md mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Memory Forge</h2>
        <p className="text-slate-500 text-sm mt-1">Strengthen your working memory by recalling the pattern.</p>
        <div className="mt-4 flex items-center justify-center space-x-4">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">Level {level}</span>
          <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-xs font-semibold">{tilesToShow} Tiles</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 w-full aspect-square">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const isHighlighted = (gameState === 'showing' && activePattern.includes(i)) || 
                                (gameState === 'playing' && userPattern.includes(i)) ||
                                (gameState === 'result' && activePattern.includes(i));
          
          const tileClass = isHighlighted
            ? gameState === 'result' 
              ? isCorrect ? 'bg-green-500 scale-95' : 'bg-red-500 scale-95'
              : 'bg-blue-500 scale-95'
            : 'bg-slate-100 hover:bg-slate-200';

          return (
            <button
              key={i}
              onClick={() => handleTileClick(i)}
              className={`w-full aspect-square rounded-lg transition-all duration-300 ${tileClass} shadow-inner cursor-pointer`}
              disabled={gameState !== 'playing'}
            />
          );
        })}
      </div>

      <div className="mt-8 w-full">
        {gameState === 'idle' && (
          <button
            onClick={generatePattern}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition shadow-lg shadow-blue-200"
          >
            Start Round
          </button>
        )}
        {gameState === 'showing' && (
          <div className="text-center py-3 text-blue-600 font-medium animate-pulse">
            Memorize the pattern...
          </div>
        )}
        {gameState === 'playing' && (
          <div className="text-center py-3 text-slate-600 font-medium">
            Recall: {userPattern.length} / {activePattern.length}
          </div>
        )}
        {gameState === 'result' && (
          <div className={`text-center py-3 font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? 'Excellent! Leveling up...' : 'Pattern Missed. Try again?'}
          </div>
        )}
      </div>
    </div>
  );
};
