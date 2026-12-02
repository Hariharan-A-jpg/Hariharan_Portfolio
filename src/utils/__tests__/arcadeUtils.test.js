import { describe, it, expect } from 'vitest';
import { calculateTypingMetrics } from '../typingCalculations';
import { CODE_BREAKER_QUESTIONS } from '../../data/codeBreakerQuestions';
import { TYPING_SENTENCES } from '../../data/typingSentences';

describe('calculateTypingMetrics', () => {
  it('computes 100% accuracy and net WPM for exact typing', () => {
    const target = 'hello world test case'; // 21 chars
    const result = calculateTypingMetrics(target, target, 15);
    expect(result.correctChars).toBe(21);
    expect(result.incorrectChars).toBe(0);
    expect(result.accuracy).toBe(100);
    expect(result.netWpm).toBe(17); // (21/5) / 0.25 = 16.8 -> 17
    expect(result.isCompleted).toBe(true);
  });

  it('tracks incorrect characters and unfinished text accurately', () => {
    const target = 'const x = 42;';
    const typed = 'const y =';
    const result = calculateTypingMetrics(target, typed, 10);
    expect(result.correctChars).toBe(8);
    expect(result.incorrectChars).toBe(1);
    expect(result.remainingChars).toBe(target.length - typed.length);
    expect(result.accuracy).toBe(89);
    expect(result.isCompleted).toBe(false);
  });
});

describe('CODE_BREAKER_QUESTIONS dataset', () => {
  it('contains at least 20 curated questions across all 4 topics and 3 difficulties', () => {
    expect(CODE_BREAKER_QUESTIONS.length).toBeGreaterThanOrEqual(20);
    const topics = new Set(CODE_BREAKER_QUESTIONS.map((q) => q.topic));
    const diffs = new Set(CODE_BREAKER_QUESTIONS.map((q) => q.difficulty));
    expect(topics).toEqual(new Set(['JavaScript', 'Python', 'Java', 'SQL']));
    expect(diffs).toEqual(new Set(['Easy', 'Medium', 'Hard']));
  });

  it('has valid options and correctIndex on every question', () => {
    for (const q of CODE_BREAKER_QUESTIONS) {
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
});

describe('TYPING_SENTENCES dataset', () => {
  it('contains short and long developer-related sentences', () => {
    const lengths = new Set(TYPING_SENTENCES.map((s) => s.length));
    expect(lengths).toEqual(new Set(['short', 'long']));
    expect(TYPING_SENTENCES.length).toBeGreaterThanOrEqual(8);
  });
});
