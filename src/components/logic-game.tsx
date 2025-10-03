'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateLogicPuzzle } from '@/lib/game-logic';
import type { LogicProblem } from '@/lib/types';
import { usePerformanceData } from '@/hooks/use-performance-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { CheckCircle2, XCircle, Clock, Star, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TOTAL_QUESTIONS = 10;
const GAME_TIME_SECONDS = 90;

export default function LogicGame() {
  const [level, setLevel] = useState(1);
  const [problem, setProblem] = useState<LogicProblem | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [questionNumber, setQuestionNumber] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'results'>('idle');
  const [timeLeft, setTimeLeft] = useState(GAME_TIME_SECONDS);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const { addResult } = usePerformanceData();
  const { toast } = useToast();

  const nextProblem = useCallback(() => {
    setFeedback(null);
    setUserAnswer('');
    setProblem(generateLogicPuzzle(level));
    setQuestionNumber((prev) => prev + 1);
  }, [level]);

  const startGame = () => {
    setLevel(1);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setQuestionNumber(0);
    setTimeLeft(GAME_TIME_SECONDS);
    setGameState('playing');
    nextProblem();
  };

  const endGame = useCallback(() => {
    setGameState('results');
    if (questionNumber > 1) {
        addResult({ type: 'logic', score, correct: correctCount, total: questionNumber - 1, level });
    }
  }, [addResult, score, correctCount, questionNumber, level]);

  useEffect(() => {
    if (gameState === 'playing' && (questionNumber > TOTAL_QUESTIONS || timeLeft <= 0)) {
      endGame();
    }
  }, [gameState, questionNumber, timeLeft, endGame]);

  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem || userAnswer.trim() === '') return;

    const answerIsCorrect = parseInt(userAnswer, 10) === problem.answer;

    if (answerIsCorrect) {
      setFeedback('correct');
      setScore((prev) => prev + level * 15);
      setCorrectCount((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      if (streak + 1 >= 2) {
        setLevel((prev) => prev + 1);
        setStreak(0);
        toast({ title: 'Level Up!', description: `You've reached level ${level + 1} in logic puzzles!`, variant: 'default' });
      }
    } else {
      setFeedback('incorrect');
      setScore((prev) => Math.max(0, prev - level * 7));
      setStreak(0);
    }

    setTimeout(() => {
        nextProblem();
    }, 500);
  };

  const progressPercentage = useMemo(() => (questionNumber / TOTAL_QUESTIONS) * 100, [questionNumber]);
  const timeProgressPercentage = useMemo(() => (timeLeft / GAME_TIME_SECONDS) * 100, [timeLeft]);

  if (gameState === 'idle') {
    return (
      <Card className="w-full max-w-lg mx-auto text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Logic Puzzles</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p>Find the next number in the sequence. You have {GAME_TIME_SECONDS} seconds.</p>
          <Button onClick={startGame} size="lg">Start Puzzle</Button>
        </CardContent>
      </Card>
    );
  }

  if (gameState === 'playing' && problem) {
    return (
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
           <div className="flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Target className="w-4 h-4"/> Puzzle: {Math.min(questionNumber, TOTAL_QUESTIONS)}/{TOTAL_QUESTIONS}</div>
                <div className="flex items-center gap-2"><Star className="w-4 h-4"/> Level: {level}</div>
           </div>
           <div className="flex justify-between items-center text-lg font-bold">
                <div className="text-primary">Score: {score}</div>
                <div className="flex items-center gap-2 text-accent-foreground"><Clock className="w-5 h-5 text-accent"/> {timeLeft}s</div>
           </div>
           <Progress value={timeProgressPercentage} className="h-2 [&>div]:bg-accent" />
           <Progress value={progressPercentage} className="h-2" />
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnswerSubmit} className="flex flex-col gap-6 items-center">
            <div className="relative w-full h-24">
                <AnimatePresence>
                <motion.div
                    key={questionNumber}
                    initial={{ opacity: 0, y: 50, scale: 0.5 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -50, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                >
                    <div className="text-sm text-muted-foreground">{problem.question.split('?')[0]}?</div>
                    <div className="text-3xl sm:text-4xl font-bold tracking-wider">{problem.question.split('?')[1]}</div>
                </motion.div>
                </AnimatePresence>
            </div>
            
            <div className="relative w-full">
              <Input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Next number"
                className={`text-center text-2xl h-14 transition-all duration-300 ${
                  feedback === 'correct' ? 'ring-2 ring-green-500 bg-green-50' : ''
                } ${
                  feedback === 'incorrect' ? 'ring-2 ring-red-500 bg-red-50' : ''
                }`}
                autoFocus
                onKeyDown={(e) => { if (e.key === 'Enter') handleAnswerSubmit(e) }}
              />
              <AnimatePresence>
              {feedback && (
                  <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                      {feedback === 'correct' && <CheckCircle2 className="text-green-500" />}
                      {feedback === 'incorrect' && <XCircle className="text-red-500" />}
                  </motion.div>
              )}
              </AnimatePresence>
            </div>
            <Button type="submit" className="w-full">Submit</Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <AlertDialog open={gameState === 'results'} onOpenChange={() => gameState === 'results' && setGameState('idle')}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Puzzles Complete!</AlertDialogTitle>
            <AlertDialogDescription>
              Here's your performance:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid grid-cols-2 gap-4 my-4 text-center">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Final Score</p>
              <p className="text-3xl font-bold">{score}</p>
            </div>
             <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Accuracy</p>
              <p className="text-3xl font-bold">{questionNumber > 1 ? ((correctCount / (questionNumber - 1)) * 100).toFixed(0) : 0}%</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Correct Puzzles</p>
              <p className="text-3xl font-bold">{correctCount}/{questionNumber > 1 ? questionNumber - 1 : 0}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Final Level</p>
              <p className="text-3xl font-bold">{level}</p>
            </div>
          </div>
          <AlertDialogFooter>
             <Button variant="outline" onClick={() => setGameState('idle')}>Go to Dashboard</Button>
            <AlertDialogAction onClick={startGame}>Play Again</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
  );
}
