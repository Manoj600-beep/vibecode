import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // eslint-disable-next-line no-loop-func
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  
  const directionRef = useRef(direction);
  const lastMoveDirectionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    lastMoveDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setIsPaused(false);
    setScore(0);
    onScoreChange(0);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameOver) return;
    
    const currentDir = lastMoveDirectionRef.current;
    
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
        break;
      case ' ':
        setIsPaused(p => !p);
        break;
    }
  }, [gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        lastMoveDirectionRef.current = currentDir;
        
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setFood(generateFood(newSnake));
          const newScore = score + 1;
          setScore(newScore);
          onScoreChange(newScore);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 5) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, score, onScoreChange]);

  return (
    <div className="flex flex-col items-center justify-center w-full bg-[#0a140a]/60 backdrop-blur-sm p-4 border-2 border-[#39ff14]/30 rounded-lg">
      <div className="mb-4 flex justify-between w-full items-center border-b-4 border-[#39ff14] pb-2">
        <img 
          src="https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80" 
          alt="Real Snake" 
          className="h-12 object-cover border-2 border-[#dfff00] rounded shadow-[0_0_10px_#dfff00]"
          referrerPolicy="no-referrer"
        />
        <div className="text-2xl font-mono text-[#39ff14]">
          [ENTITIES: {score.toString().padStart(4, '0')}]
        </div>
      </div>

      <div 
        className="relative bg-[#0a140a] border-4 border-[#dfff00] overflow-hidden"
        style={{
          width: `${GRID_SIZE * 20}px`,
          height: `${GRID_SIZE * 20}px`,
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-20" 
             style={{
               backgroundImage: 'linear-gradient(to right, #39ff14 1px, transparent 1px), linear-gradient(to bottom, #39ff14 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Food */}
        <div
          className="absolute cyclone-food"
          style={{
            width: '20px',
            height: '20px',
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'bg-white' : 'bg-[#39ff14]'}`}
              style={{
                width: '20px',
                height: '20px',
                left: `${segment.x * 20}px`,
                top: `${segment.y * 20}px`,
                border: '1px solid #0a140a'
              }}
            />
          );
        })}

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-[#0a140a]/90 flex flex-col items-center justify-center z-20">
            <img 
              src="https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80" 
              alt="Real Snake" 
              className="h-32 mb-4 object-cover border-4 border-[#dfff00] rounded-lg shadow-[0_0_20px_#dfff00]"
              referrerPolicy="no-referrer"
            />
            <p className="text-[#39ff14] mb-8 font-mono text-2xl">&gt; NEW GAME</p>
            <button
              onClick={resetGame}
              className="px-8 py-4 bg-[#0a140a] border-4 border-[#39ff14] text-[#39ff14] text-xl font-bold hover:bg-[#39ff14] hover:text-[#0a140a] transition-none uppercase tracking-wider"
            >
              [ RESTART ]
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-[#0a140a]/80 flex items-center justify-center z-20">
            <h3 className="text-5xl font-bold text-[#39ff14] uppercase tracking-widest glitch-text" data-text="SUSPENDED">SUSPENDED</h3>
          </div>
        )}
      </div>

      <div className="mt-6 text-[#dfff00] text-xl font-mono flex gap-6 w-full justify-between">
        <span>&gt; INPUT: [W,A,S,D]</span>
        <span>&gt; INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
}
