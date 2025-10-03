import type { MathProblem, LogicProblem } from './types';

function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generateOptions(answer: number, level: number): number[] {
    const options: Set<number> = new Set([answer]);
    const variation = Math.max(5, Math.ceil(answer * (0.2 + level * 0.05)));

    while (options.size < 4) {
        const wrongAnswer = answer + getRandomInt(-variation, variation);
        if (wrongAnswer !== answer) {
            options.add(wrongAnswer);
        }
    }
    
    return shuffleArray(Array.from(options));
}

export function generateMathProblem(level: number): MathProblem {
  const opChoice = getRandomInt(1, Math.min(4, Math.floor(level / 2) + 1));
  const maxNumber = level * 5 + 5;

  let question = '';
  let answer = 0;
  let problemType: MathProblem['problemType'] = 'addition';

  switch (opChoice) {
    case 2: // Subtraction
      const aSub = getRandomInt(level, maxNumber);
      const bSub = getRandomInt(0, aSub);
      question = `${aSub} - ${bSub}`;
      answer = aSub - bSub;
      problemType = 'subtraction';
      break;
    case 3: // Multiplication
      const aMul = getRandomInt(1, level + 2);
      const bMul = getRandomInt(1, 9);
      question = `${aMul} × ${bMul}`;
      answer = aMul * bMul;
      problemType = 'multiplication';
      break;
    case 4: // Division
      const bDiv = getRandomInt(2, 9);
      const resDiv = getRandomInt(1, level + 1);
      const aDiv = bDiv * resDiv;
      question = `${aDiv} ÷ ${bDiv}`;
      answer = resDiv;
      problemType = 'division';
      break;
    case 1: // Addition
    default:
      const aAdd = getRandomInt(0, maxNumber);
      const bAdd = getRandomInt(0, maxNumber);
      question = `${aAdd} + ${bAdd}`;
      answer = aAdd + bAdd;
      problemType = 'addition';
      break;
  }
  const options = generateOptions(answer, level);
  return { type: 'math', problemType, question, answer, options };
}

export function generateLogicPuzzle(level: number): LogicProblem {
    const isArithmetic = Math.random() > 0.5;
    let question = '';
    let answer = 0;
    let problemType: LogicProblem['problemType'] = 'arithmetic_sequence';
    
    if (isArithmetic) {
        // Arithmetic sequence: a, a+d, a+2d, ...
        const start = getRandomInt(1, 10 * level);
        const diff = getRandomInt(1, 5 * level);
        const sequence = [start, start + diff, start + 2 * diff, start + 3 * diff];
        answer = start + 4 * diff;
        question = `What's next? ${sequence.join(', ')}, ...`;
        problemType = 'arithmetic_sequence';
    } else {
        // Geometric sequence: a, ar, ar^2, ...
        const start = getRandomInt(1, 5);
        const ratio = getRandomInt(2, 4);
        const sequence = [start, start * ratio, start * ratio * ratio];
        answer = start * ratio * ratio * ratio;
        question = `What's next? ${sequence.join(', ')}, ...`;
        problemType = 'geometric_sequence';
    }

    const options = generateOptions(answer, level);
    return { type: 'logic', problemType, question, answer, options };
}
