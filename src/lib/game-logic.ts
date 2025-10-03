import type { MathProblem, LogicProblem } from './types';

function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMathProblem(level: number): MathProblem {
  const opChoice = getRandomInt(1, Math.min(4, Math.floor(level / 2) + 1));
  const maxNumber = level * 5 + 5;

  switch (opChoice) {
    case 2: // Subtraction
      const aSub = getRandomInt(level, maxNumber);
      const bSub = getRandomInt(0, aSub);
      return { type: 'math', problemType: 'subtraction', question: `${aSub} - ${bSub}`, answer: aSub - bSub };
    case 3: // Multiplication
      const aMul = getRandomInt(1, level + 2);
      const bMul = getRandomInt(1, 9);
      return { type: 'math', problemType: 'multiplication', question: `${aMul} × ${bMul}`, answer: aMul * bMul };
    case 4: // Division
      const bDiv = getRandomInt(2, 9);
      const resDiv = getRandomInt(1, level + 1);
      const aDiv = bDiv * resDiv;
      return { type: 'math', problemType: 'division', question: `${aDiv} ÷ ${bDiv}`, answer: resDiv };
    case 1: // Addition
    default:
      const aAdd = getRandomInt(0, maxNumber);
      const bAdd = getRandomInt(0, maxNumber);
      return { type: 'math', problemType: 'addition', question: `${aAdd} + ${bAdd}`, answer: aAdd + bAdd };
  }
}

export function generateLogicPuzzle(level: number): LogicProblem {
    const isArithmetic = Math.random() > 0.5;
    if (isArithmetic) {
        // Arithmetic sequence: a, a+d, a+2d, ...
        const start = getRandomInt(1, 10 * level);
        const diff = getRandomInt(1, 5 * level);
        const sequence = [start, start + diff, start + 2 * diff, start + 3 * diff];
        const answer = start + 4 * diff;
        return {
            type: 'logic',
            problemType: 'arithmetic_sequence',
            question: `What's next? ${sequence.join(', ')}, ...`,
            answer,
        };
    } else {
        // Geometric sequence: a, ar, ar^2, ...
        const start = getRandomInt(1, 5);
        const ratio = getRandomInt(2, 4);
        const sequence = [start, start * ratio, start * ratio * ratio];
        const answer = start * ratio * ratio * ratio;
         return {
            type: 'logic',
            problemType: 'geometric_sequence',
            question: `What's next? ${sequence.join(', ')}, ...`,
            answer,
        };
    }
}
