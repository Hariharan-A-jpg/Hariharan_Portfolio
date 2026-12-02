import { describe, it, expect } from 'vitest';
import {
  createInitialVaultState,
  discoverClueInState,
  applyHintInState,
  recordMistakeInState,
  validateStageSubmission,
  completeStageInState,
} from '../digitalVaultEngine';
import { DIFFICULTY_CONFIG, getVaultPuzzleSet } from '../../data/digitalVaultConfig';

describe('Digital Vault difficulty & scoring engine', () => {
  it('configures timers and hint limits per difficulty', () => {
    expect(DIFFICULTY_CONFIG.easy.durationSec).toBe(1200);
    expect(DIFFICULTY_CONFIG.easy.maxHints).toBe(6);
    expect(DIFFICULTY_CONFIG.normal.durationSec).toBe(900);
    expect(DIFFICULTY_CONFIG.normal.maxHints).toBe(4);
    expect(DIFFICULTY_CONFIG.hard.durationSec).toBe(600);
    expect(DIFFICULTY_CONFIG.hard.maxHints).toBe(2);
  });

  it('awards +50 for new clue and prevents duplicate clue scoring', () => {
    let state = createInitialVaultState('normal');
    const first = discoverClueInState(state, { id: 'c1', label: 'Clue 1' });
    expect(first.added).toBe(true);
    expect(first.state.score).toBe(50);

    const dup = discoverClueInState(first.state, { id: 'c1', label: 'Clue 1' });
    expect(dup.added).toBe(false);
    expect(dup.state.score).toBe(50);
  });

  it('applies hint penalty (-50) and mistake penalty (-10)', () => {
    let state = createInitialVaultState('hard');
    state = discoverClueInState(state, { id: 'c1', label: 'Clue 1' }).state; // 50
    state = discoverClueInState(state, { id: 'c2', label: 'Clue 2' }).state; // 100
    state = applyHintInState(state).state; // 50, hintsUsedInCurrentStage = true
    expect(state.score).toBe(50);
    expect(state.hintsUsedInCurrentStage).toBe(true);

    state = recordMistakeInState(state); // 40
    expect(state.score).toBe(40);
    expect(state.mistakes).toBe(1);
  });

  it('validates all 5 stages and triggers VICTORY only after Stage 5', () => {
    let state = createInitialVaultState('normal');
    const puzzles = getVaultPuzzleSet('normal');

    for (let i = 0; i < puzzles.stages.length; i += 1) {
      const stage = puzzles.stages[i];
      expect(validateStageSubmission(stage.id, 'WRONG', 'normal')).toBe(false);
      expect(validateStageSubmission(stage.id, stage.answer, 'normal')).toBe(true);
      state = completeStageInState(state, stage.id);

      if (i < puzzles.stages.length - 1) {
        expect(state.status).toBe('PLAYING');
        expect(state.stageIndex).toBe(i + 1);
      } else {
        expect(state.status).toBe('VICTORY');
      }
    }

    // 5 stages * (200 + 100 no-hint bonus) + 500 completion bonus = 2000
    expect(state.score).toBe(2000);
  });

  it('uses distinct sequences on Hard difficulty', () => {
    const normal = getVaultPuzzleSet('normal');
    const hard = getVaultPuzzleSet('hard');
    expect(normal.stages[0].answer).not.toBe(hard.stages[0].answer);
    expect(normal.stages[4].answer).not.toBe(hard.stages[4].answer);
  });
});
