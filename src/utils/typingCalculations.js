/**
 * Consistent WPM and accuracy calculations for Typing Rush.
 * Standard 5-character word definition: Net WPM = (correctChars / 5) / elapsedMinutes.
 */
export function calculateTypingMetrics(targetText, typedText, elapsedSeconds) {
  const safeTarget = typeof targetText === 'string' ? targetText : '';
  const safeTyped = typeof typedText === 'string' ? typedText : '';

  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i < safeTyped.length; i++) {
    if (i < safeTarget.length && safeTyped[i] === safeTarget[i]) {
      correctChars += 1;
    } else {
      incorrectChars += 1;
    }
  }

  const totalTyped = safeTyped.length;
  const remainingChars = Math.max(0, safeTarget.length - totalTyped);
  const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;

  const effectiveMinutes = Math.max(elapsedSeconds, 1) / 60;
  const rawWpm = Math.round((totalTyped / 5) / effectiveMinutes);
  const netWpm = totalTyped > 0 ? Math.round((correctChars / 5) / effectiveMinutes) : 0;

  // Score rewards both speed and accuracy
  const score = Math.max(0, Math.round(netWpm * (accuracy / 100) * 10));

  return {
    correctChars,
    incorrectChars,
    remainingChars,
    totalTyped,
    accuracy,
    rawWpm,
    netWpm,
    score,
    isCompleted: safeTyped.length >= safeTarget.length && safeTarget.length > 0,
  };
}
