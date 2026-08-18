export const HYPE_TRIGGER_WORDS = [
  'guarantee', '7 days', '10 days', 'get rich', '1 crore', 'replace every',
  'secret skill', 'make millions', 'become expert overnight', 'no coding required'
];

export function evaluateHypeLevel(reel) {
  let isHype = false;
  let penalty = 0;
  let reasons = [];

  const textToScan = `${reel.title || ''} ${reel.description || ''} ${reel.tags?.join(' ') || ''}`.toLowerCase();

  HYPE_TRIGGER_WORDS.forEach(trigger => {
    if (textToScan.includes(trigger)) {
      isHype = true;
      penalty += 15;
      reasons.push(`Contains sensational promise: "${trigger}"`);
    }
  });

  if (reel.hypeScore && reel.hypeScore >= 7) {
    isHype = true;
    penalty += (reel.hypeScore - 5) * 5;
    reasons.push(`High content hype score rating (${reel.hypeScore}/10)`);
  }

  if (reel.educationalValue && reel.educationalValue <= 3 && (reel.category?.includes('Career') || reel.category?.includes('AI'))) {
    penalty += 10;
    reasons.push(`Low educational value relative to career/AI topic claims`);
  }

  return {
    isHype,
    penalty: Math.min(35, penalty),
    reason: reasons.length > 0 ? reasons.join('. ') : 'High educational value, low hype detected.'
  };
}
