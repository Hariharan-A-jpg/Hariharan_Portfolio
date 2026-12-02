export const DIFFICULTY_CONFIG = {
  easy: {
    id: 'easy',
    label: 'Easy',
    durationSec: 20 * 60,
    maxHints: 6,
    summary: '20 min timer • 6 hints • Clearer clue descriptions',
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    durationSec: 15 * 60,
    maxHints: 4,
    summary: '15 min timer • 4 hints • Balanced escape challenge',
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    durationSec: 10 * 60,
    maxHints: 2,
    summary: '10 min timer • 2 hints • Harder cipher & sequences',
  },
};

export const SCORING_RULES = {
  stageComplete: 200,
  clueDiscovered: 50,
  noHintStageBonus: 100,
  hintPenalty: -50,
  mistakePenalty: -10,
  gameCompleteBonus: 500,
};

export function caesarShiftText(text, shift) {
  return text.replace(/[A-Z]/g, (char) => {
    const code = char.charCodeAt(0) - 65;
    const shifted = ((code + shift) % 26 + 26) % 26;
    return String.fromCharCode(65 + shifted);
  });
}

export function getVaultPuzzleSet(difficulty = 'normal') {
  const isHard = difficulty === 'hard';
  const isEasy = difficulty === 'easy';

  const stage1Pin = isHard ? '8351' : '4279';
  const vaultFrag1 = isHard ? '37' : '19';
  const vaultFrag2 = isHard ? '62' : '48';
  const vaultFrag3 = isHard ? '74' : '63';

  const terminalChecksum = isHard ? '8154' : '545';
  const terminalPorts = isHard ? [21, 53, 8080] : [22, 80, 443];

  const cipherShift = isHard ? 5 : 3;
  const cipherKeyword = isHard ? 'PULSE' : 'NOVA';
  const cipherPlaintext = `ACCESS KEYWORD: ${cipherKeyword}`;
  const cipherEncrypted = caesarShiftText(cipherPlaintext, cipherShift);

  const gridSequence = isHard
    ? ['DELTA', 'BETA', 'GAMMA', 'ALPHA']
    : ['ALPHA', 'BETA', 'GAMMA', 'DELTA'];

  const finalVaultCode = `${vaultFrag1}${vaultFrag2}${vaultFrag3}`;

  return {
    stages: [
      {
        id: 'desk',
        number: 1,
        title: 'The Forgotten Desk',
        subtitle: 'Inspect the lab desk to unlock the 4-digit drawer.',
        hint: isEasy
          ? `Combine Sticky Note (${stage1Pin.slice(0, 2)}), Keyboard Note (${stage1Pin[2]}), and Monitor (${stage1Pin[3]}).`
          : 'Check the sticky note, under the keyboard, and the active node count on the monitor.',
        answer: stage1Pin,
        objects: [
          {
            id: 'desk-sticky',
            label: 'Sticky Note',
            clueId: 'clue-desk-sticky',
            clueLabel: `Desk PIN Prefix: ${stage1Pin.slice(0, 2)}__`,
            description: isEasy
              ? `Handwritten note stuck to the bezel: "First two drawer digits are ${stage1Pin.slice(0, 2)}. Check under the keyboard for digit 3."`
              : `Smudged yellow note: "Bay ${stage1Pin[0]}, Rack ${stage1Pin[1]}. Digit #3 is taped beneath the keyboard."`,
          },
          {
            id: 'desk-hidden',
            label: 'Keyboard Underside',
            clueId: 'clue-desk-hidden',
            clueLabel: `Desk PIN 3rd Digit: __${stage1Pin[2]}_`,
            description: `You flip the mechanical keyboard and spot a scratched label: "3rd digit = ${stage1Pin[2]}".`,
          },
          {
            id: 'desk-monitor',
            label: 'Lab Monitor',
            clueId: 'clue-desk-monitor',
            clueLabel: `Desk PIN 4th Digit: ___${stage1Pin[3]}`,
            description: `System status screen shows "${stage1Pin[3]} active security nodes online". Note says: "Final drawer digit = active nodes."`,
          },
          {
            id: 'desk-notebook',
            label: 'Engineer Notebook',
            clueId: 'clue-vault-frag-1',
            clueLabel: `Vault Code Part 1: ${vaultFrag1}----`,
            description: `Inside the margin, underlined twice: "Master Vault Prefix = ${vaultFrag1}". Keep this for the final vault!`,
          },
        ],
      },
      {
        id: 'terminal',
        number: 2,
        title: 'The Terminal',
        subtitle: 'Run safe diagnostic commands in the simulated shell to unlock the port.',
        hint: isEasy
          ? `Run "scan" to see open ports, add them together (${terminalChecksum}), then run "unlock ${terminalChecksum}".`
          : 'Type "help" or "ls", inspect readme.txt, run "scan", and unlock using the sum of open ports.',
        answer: terminalChecksum,
        ports: terminalPorts,
        objects: [
          {
            id: 'term-log',
            label: 'System Log Card',
            clueId: 'clue-vault-frag-2',
            clueLabel: `Vault Code Part 2: --${vaultFrag2}--`,
            description: `Recovered kernel printout: "Master Vault Middle Pair = ${vaultFrag2}".`,
          },
        ],
      },
      {
        id: 'cipher',
        number: 3,
        title: 'The Encrypted File',
        subtitle: 'Use the Caesar Cipher Decoder to reveal the hidden keyword.',
        hint: isEasy
          ? `Shift backwards by ${cipherShift} letters (decode shift -${cipherShift}) to read "${cipherKeyword}".`
          : 'Adjust the decoder shift slider until the encrypted text forms readable English words, then submit the keyword.',
        encryptedText: cipherEncrypted,
        shift: cipherShift,
        answer: cipherKeyword,
        objects: [
          {
            id: 'cipher-header',
            label: 'File Metadata',
            clueId: 'clue-cipher-meta',
            clueLabel: `Cipher Type: Caesar Shift`,
            description: isEasy
              ? `Header tag reads: "ENC=CAESAR_SHIFT_${cipherShift}".`
              : 'Header tag reads: "ENC=CAESAR". Shift every letter back by the same offset.',
          },
          {
            id: 'cipher-footer',
            label: 'Vault Checksum Note',
            clueId: 'clue-vault-frag-3',
            clueLabel: `Vault Code Part 3: ----${vaultFrag3}`,
            description: `Appended signature block: "Master Vault Suffix = ${vaultFrag3}".`,
          },
        ],
      },
      {
        id: 'grid',
        number: 4,
        title: 'The Security Grid',
        subtitle: 'Activate the 4 circuit switches in the exact security order.',
        hint: isEasy
          ? `Order is ${gridSequence.join(' -> ')}.`
          : 'Read the circuit schematic clue carefully and click each switch in ascending priority order.',
        answer: gridSequence,
        switches: [
          { id: 'ALPHA', symbol: '▲', priority: isHard ? 4 : 1, label: 'Node Alpha' },
          { id: 'BETA', symbol: '■', priority: 2, label: 'Node Beta' },
          { id: 'GAMMA', symbol: '⬡', priority: 3, label: 'Node Gamma' },
          { id: 'DELTA', symbol: '◆', priority: isHard ? 1 : 4, label: 'Node Delta' },
        ],
        ruleText: isHard
          ? 'Priority order: Diamond (1) → Square (2) → Hexagon (3) → Triangle (4).'
          : 'Priority order: Triangle (1) → Square (2) → Hexagon (3) → Diamond (4).',
        objects: [
          {
            id: 'grid-blueprint',
            label: 'Circuit Blueprint',
            clueId: 'clue-grid-order',
            clueLabel: isHard ? 'Grid: ◆ → ■ → ⬡ → ▲' : 'Grid: ▲ → ■ → ⬡ → ◆',
            description: isHard
              ? 'Lab schematic: "Power up Diamond first, then Square, Hexagon, and Triangle last."'
              : 'Lab schematic: "Power up Triangle first, then Square, Hexagon, and Diamond last."',
          },
        ],
      },
      {
        id: 'vault',
        number: 5,
        title: 'The Final Vault',
        subtitle: 'Combine all three 2-digit Vault Code fragments on the 6-digit keypad.',
        hint: `Combine Part 1 (${vaultFrag1}) + Part 2 (${vaultFrag2}) + Part 3 (${vaultFrag3}).`,
        answer: finalVaultCode,
        fragments: [vaultFrag1, vaultFrag2, vaultFrag3],
        objects: [
          {
            id: 'vault-plate',
            label: 'Vault Lock Plate',
            clueId: 'clue-vault-format',
            clueLabel: 'Format: [Part 1][Part 2][Part 3]',
            description:
              'Engraved beside the keypad: "Enter the 6-digit Master Code formed by Part 1, Part 2, and Part 3 from your Clue Inventory."',
          },
        ],
      },
    ],
  };
}
