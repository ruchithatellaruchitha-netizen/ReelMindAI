import { calculateReelScore } from './scoringService.js';
import { analyzeInterestsAndRecommend } from './geminiService.js';

export async function generateRecommendation({ studentId, interactions, availableReels, interestProfile }) {
  // 1. Exclude Reels already watched by the student (Repetition Control)
  const watchedReelIds = new Set(interactions.map(i => i.reelId));
  const candidateReels = availableReels.filter(r => !watchedReelIds.has(r.id));

  // If all reels watched, allow candidate from all available tech reels
  const pool = candidateReels.length > 0 ? candidateReels : availableReels;

  // 2. Score and rank candidates using scoring engine
  const scoredCandidates = pool.map(reel => {
    const scoringResult = calculateReelScore(reel, interestProfile);
    return {
      reel,
      score: scoringResult.score,
      breakdown: scoringResult.breakdown,
      hypeEval: scoringResult.hypeEval
    };
  }).sort((a, b) => b.score - a.score);

  const topScoredCandidate = scoredCandidates[0]?.reel || availableReels[0];

  // 3. AI Semantic analysis and visual explanation generation via Gemini (or deterministic engine)
  const aiAnalysis = await analyzeInterestsAndRecommend({
    studentId,
    interactions,
    availableReels: pool
  });

  // Ensure top recommended reel matches candidate pool selection if AI picks invalid title
  const matchingReelInCatalog = pool.find(r => 
    r.title.toLowerCase().includes(aiAnalysis.recommendedTechReel?.title?.toLowerCase() || '') ||
    r.category === aiAnalysis.recommendedTechReel?.category
  ) || topScoredCandidate;

  return {
    id: `rec-${Date.now()}`,
    studentId,
    currentReel: {
      title: aiAnalysis.currentReel?.title || interactions[interactions.length - 1]?.reelTitle || "Developer Hardware Comparison",
      topic: aiAnalysis.currentReel?.topic || "Developer Technology"
    },
    interestDetected: {
      primary: aiAnalysis.interestDetected?.primary || interestProfile.primaryInterest || "Software Engineering",
      secondary: aiAnalysis.interestDetected?.secondary || interestProfile.secondaryInterests || ["Programming", "DSA"],
      confidence: aiAnalysis.interestDetected?.confidence || interestProfile.confidence || "High",
      interestScore: aiAnalysis.interestDetected?.interestScore || 91
    },
    evidence: aiAnalysis.evidence || interestProfile.evidence,
    learningIntent: aiAnalysis.learningIntent || interestProfile.learningIntent || "Career & Interview Preparation",
    recommendedTechReel: {
      id: matchingReelInCatalog.id,
      title: matchingReelInCatalog.title,
      description: matchingReelInCatalog.description,
      thumbnail: matchingReelInCatalog.thumbnail,
      creator: matchingReelInCatalog.creator,
      topic: matchingReelInCatalog.topics?.[0] || matchingReelInCatalog.category,
      category: matchingReelInCatalog.category,
      difficulty: matchingReelInCatalog.difficulty,
      score: Math.max(scoredCandidates[0]?.score || 90, aiAnalysis.recommendedTechReel?.score || 92)
    },
    whyThisRecommendation: aiAnalysis.whyThisRecommendation || 
      `Instead of recommending another generic meme, LearnReel AI inferred your broader interest in ${interestProfile.primaryInterest || 'Software Engineering'} and selected high-value learning content.`,
    learningBridge: aiAnalysis.learningBridge || 
      `${interestProfile.primaryInterest || 'Programming'} -> Software Engineering -> Interview Preparation -> ${matchingReelInCatalog.category}`,
    hypeCheck: aiAnalysis.hypeCheck || { isHype: false, reason: "Verified educational focus with zero hype." },
    alternativeTopics: aiAnalysis.alternativeTopics || ["REST APIs", "Cloud Infrastructure"],
    reasoningSummary: aiAnalysis.reasoningSummary || "Successfully bridged student scrolling behavior to useful technical learning step.",
    createdAt: new Date().toISOString()
  };
}
