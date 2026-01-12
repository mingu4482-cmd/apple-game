
import React, { useState, useEffect, useCallback } from 'react';
import Apple from './components/Apple';
import { AppleData, GameState } from './types';

const GRID_COLS = 10;
const GRID_ROWS = 7;
const TOTAL_APPLES = GRID_COLS * GRID_ROWS;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    apples: [],
    score: 0,
    selectedIds: [],
    isProcessing: false
  });

  // Initialize the game board
  const initGame = useCallback(() => {
    const newApples: AppleData[] = Array.from({ length: TOTAL_APPLES }, (_, i) => ({
      id: i,
      value: Math.floor(Math.random() * 9) + 1, // 1 to 9
      status: 'active'
    }));

    setGameState({
      apples: newApples,
      score: 0,
      selectedIds: [],
      isProcessing: false
    });
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleAppleClick = (id: number) => {
    if (gameState.isProcessing) return;

    setGameState(prev => {
      const isAlreadySelected = prev.selectedIds.includes(id);
      let newSelectedIds: number[];

      if (isAlreadySelected) {
        // Deselect if already selected
        newSelectedIds = prev.selectedIds.filter(sid => sid !== id);
      } else {
        // Add to selection
        newSelectedIds = [...prev.selectedIds, id];
      }

      // Update apple statuses based on selection
      const updatedApples = prev.apples.map(apple => {
        if (newSelectedIds.includes(apple.id)) {
          return { ...apple, status: 'selected' as const };
        }
        if (apple.status === 'selected' || apple.status === 'error') {
          return { ...apple, status: 'active' as const };
        }
        return apple;
      });

      return {
        ...prev,
        apples: updatedApples,
        selectedIds: newSelectedIds
      };
    });
  };

  // Logic to check sum when 2 apples are selected
  useEffect(() => {
    if (gameState.selectedIds.length === 2 && !gameState.isProcessing) {
      const [id1, id2] = gameState.selectedIds;
      const apple1 = gameState.apples.find(a => a.id === id1);
      const apple2 = gameState.apples.find(a => a.id === id2);

      if (apple1 && apple2) {
        const sum = apple1.value + apple2.value;
        const isMatch = sum === 9;

        setGameState(prev => ({ ...prev, isProcessing: true }));

        setTimeout(() => {
          setGameState(prev => {
            const newScore = isMatch ? prev.score + 2 : prev.score;
            const newApples = prev.apples.map(apple => {
              if (apple.id === id1 || apple.id === id2) {
                if (isMatch) {
                  return { ...apple, status: 'matched' as const };
                } else {
                  return { ...apple, status: 'error' as const };
                }
              }
              return apple;
            });

            return {
              ...prev,
              apples: newApples,
              score: newScore,
              selectedIds: [],
              isProcessing: false
            };
          });

          // If it was an error, reset to 'active' after another brief delay
          if (!isMatch) {
            setTimeout(() => {
              setGameState(prev => ({
                ...prev,
                apples: prev.apples.map(apple => 
                  apple.status === 'error' ? { ...apple, status: 'active' as const } : apple
                )
              }));
            }, 300);
          }
        }, 500);
      }
    }
  }, [gameState.selectedIds, gameState.apples, gameState.isProcessing]);

  return (
    <div className="min-h-screen bg-[#fffaf0] p-4 md:p-8 flex flex-col items-center select-none">
      {/* Header / Scoreboard */}
      <div className="w-full max-w-4xl flex flex-col items-center mb-8 space-y-4">
        <h1 className="text-4xl md:text-6xl font-jua text-red-600 drop-shadow-sm flex items-center gap-2">
          🍎 사과 게임 (Sum 9)
        </h1>
        
        <div className="flex items-center gap-8 w-full justify-center">
          <div className="bg-white px-8 py-3 rounded-full shadow-lg border-4 border-yellow-400 flex items-center gap-3">
            <span className="font-bold text-gray-500 text-lg">SCORE</span>
            <span className="font-jua text-4xl text-yellow-600 tabular-nums">
              {gameState.score}
            </span>
          </div>
          
          <button 
            onClick={initGame}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all active:scale-95"
          >
            RESET
          </button>
        </div>

        <p className="text-gray-600 font-medium bg-red-50 px-4 py-1 rounded-full border border-red-100">
          두 개의 사과를 클릭해 합이 <b>9</b>가 되면 <b>+2점!</b>
        </p>
      </div>

      {/* Game Board */}
      <div className="bg-[#e67e22]/10 p-6 rounded-[2.5rem] shadow-inner border-8 border-[#d35400]/20 max-w-fit mx-auto">
        <div 
          className="grid gap-2 md:gap-4"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))` 
          }}
        >
          {gameState.apples.map((apple) => (
            <Apple 
              key={apple.id} 
              apple={apple} 
              onClick={handleAppleClick} 
            />
          ))}
        </div>
      </div>

      {/* Game Over / Win Check could be added here */}
      {gameState.apples.every(a => a.status === 'matched') && gameState.apples.length > 0 && (
        <div className="mt-8 text-center animate-bounce">
          <h2 className="text-3xl font-jua text-green-600">Great Job! Board Cleared!</h2>
          <p className="text-gray-500">Final Score: {gameState.score}</p>
        </div>
      )}

      {/* Footer Instructions */}
      <footer className="mt-auto pt-10 text-gray-400 text-sm">
        Click on two apples to find pairs summing to 9.
      </footer>
    </div>
  );
};

export default App;
