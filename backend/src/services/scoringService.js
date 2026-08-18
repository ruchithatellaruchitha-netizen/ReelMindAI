import { evaluateHypeLevel } from './hypeDetectionService.js';

export function calculateReelScore(candidateReel, interestProfile) {
  // 1. Interest Match (30%)
  const primaryInt = interestProfile.primaryInterest || 'Software Engineering';
  const categoryMatch = candidateReel.category === primaryInt || candidateReel.topics?.includes(primaryInt);
  const secondaryMatch = interestProfile.secondaryInterests?.some(sec => candidateReel.topics?.includes(sec));
  
  let interestMatchScore = 50;
  if (categoryMatch) interestMatchScore = 100;
  else if (secondaryMatch) interestMatchScore = 80;
  else if (candidateReel.topics?.includes('Software Engineering') || candidateReel.topics?.includes('DSA')) interestMatchScore = 85;

  // 2. Semantic Relevance (20%)
  let semanticRelevanceScore = candidateReel.qualityScore ? candidateReel.qualityScore * 10 : 80;
  if (primaryInt === 'Software Engineering' && candidateReel.category === 'DSA') {
    semanticRelevanceScore = 95; // Next step learning bridge
  }

  // 3. Educational Value (20%)
  const educationalValueScore = (candidateReel.educationalValue || 5) * 10;

  // 4. Career/Practical Value (10%)
  const careerValueScore = (candidateReel.careerRelevance || 5) * 10;

  // 5. Engagement Potential (10%)
  const engagementScore = (candidateReel.entertainmentValue || 5) * 10;

  // 6. Difficulty Match (5%)
  const preferredDiff = interestProfile.preferredDifficulty || 'Intermediate';
  const diffMatchScore = candidateReel.difficulty === preferredDiff ? 100 : 70;

  // 7. Content Quality (5%)
  const contentQualityScore = (candidateReel.qualityScore || 8) * 10;

  // Weighted sum before hype penalty
  const rawScore = 
    (interestMatchScore * 0.30) +
    (semanticRelevanceScore * 0.20) +
    (educationalValueScore * 0.20) +
    (careerValueScore * 0.10) +
    (engagementScore * 0.10) +
    (diffMatchScore * 0.05) +
    (contentQualityScore * 0.05);

  // 8. Hype Penalty Subtraction
  const hypeEval = evaluateHypeLevel(candidateReel);
  const finalScore = Math.max(0, Math.min(100, Math.round(rawScore - hypeEval.penalty)));

  return {
    score: finalScore,
    breakdown: {
      interestMatch: Math.round(interestMatchScore * 0.30),
      semanticRelevance: Math.round(semanticRelevanceScore * 0.20),
      educationalValue: Math.round(educationalValueScore * 0.20),
      careerValue: Math.round(careerValueScore * 0.10),
      engagement: Math.round(engagementScore * 0.10),
      difficultyMatch: Math.round(diffMatchScore * 0.05),
      contentQuality: Math.round(contentQualityScore * 0.05),
      hypePenalty: hypeEval.penalty
    },
    hypeEval
  };
}
