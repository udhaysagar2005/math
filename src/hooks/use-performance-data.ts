'use client';

import { useState, useEffect, useCallback } from 'react';
import type { PerformanceData, GameResult } from '@/lib/types';

const LOCAL_STORAGE_KEY = 'brainboost-performance';

const getInitialData = (): PerformanceData => ({
  math: [],
  logic: [],
});

export function usePerformanceData() {
  const [data, setData] = useState<PerformanceData | null>(null);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      setData(item ? JSON.parse(item) : getInitialData());
    } catch (error) {
      console.error('Failed to read performance data from localStorage', error);
      setData(getInitialData());
    }
  }, []);

  const addResult = useCallback((result: GameResult) => {
    setData(prevData => {
      const currentData = prevData ? { ...prevData } : getInitialData();
      
      const newRecord = {
        date: new Date().toISOString(),
        score: result.score,
        correct: result.correct,
        total: result.total,
        level: result.level,
      };

      currentData[result.type] = [...currentData[result.type], newRecord].slice(-50); // Keep last 50

      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(currentData));
      } catch (error) {
        console.error('Failed to save performance data to localStorage', error);
      }

      return currentData;
    });
  }, []);

  const getSummary = useCallback(() => {
    if (!data) return 'No performance data available.';
    
    const mathTotal = data.math.reduce((acc, r) => acc + r.total, 0);
    const mathCorrect = data.math.reduce((acc, r) => acc + r.correct, 0);
    const mathAccuracy = mathTotal > 0 ? (mathCorrect / mathTotal) * 100 : 0;
    
    const logicTotal = data.logic.reduce((acc, r) => acc + r.total, 0);
    const logicCorrect = data.logic.reduce((acc, r) => acc + r.correct, 0);
    const logicAccuracy = logicTotal > 0 ? (logicCorrect / logicTotal) * 100 : 0;
    
    const lastMathLevel = data.math.length > 0 ? data.math[data.math.length - 1].level : 1;
    const lastLogicLevel = data.logic.length > 0 ? data.logic[data.logic.length - 1].level : 1;

    return JSON.stringify({
        overallMathAccuracy: `${mathAccuracy.toFixed(1)}%`,
        overallLogicAccuracy: `${logicAccuracy.toFixed(1)}%`,
        recentMathLevel: lastMathLevel,
        recentLogicLevel: lastLogicLevel,
        mathSessionsPlayed: data.math.length,
        logicSessionsPlayed: data.logic.length,
    }, null, 2);
  }, [data]);

  return { data, addResult, getSummary };
}
