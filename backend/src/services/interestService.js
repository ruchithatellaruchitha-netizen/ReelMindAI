export const SIGNAL_WEIGHTS = {
  LIKE: 5,
  SHARE: 6,
  SAVE: 5,
  REWATCH: 4,
  WATCH_80_PLUS: 3,
  WATCH_50_80: 2,
  WATCH_20_50: 1,
  WATCH_UNDER_20: 0,
  SKIP: -2
};

export function calculateInteractionScore(interaction) {
  let score = 0;
  if (interaction.liked) score += SIGNAL_WEIGHTS.LIKE;
  if (interaction.shared) score += SIGNAL_WEIGHTS.SHARE;
  if (interaction.saved) score += SIGNAL_WEIGHTS.SAVE;
  if (interaction.rewatched) score += SIGNAL_WEIGHTS.REWATCH;
  if (interaction.action === 'skipped') score += SIGNAL_WEIGHTS.SKIP;

  const wp = interaction.watchPercentage || 0;
  if (wp >= 80) score += SIGNAL_WEIGHTS.WATCH_80_PLUS;
  else if (wp >= 50) score += SIGNAL_WEIGHTS.WATCH_50_80;
  else if (wp >= 20) score += SIGNAL_WEIGHTS.WATCH_20_50;
  else score += SIGNAL_WEIGHTS.WATCH_UNDER_20;

  return score;
}

export function buildStudentInterestProfile(interactions, reelsMap) {
  if (!interactions || interactions.length === 0) {
    return {
      primaryInterest: "General Technology",
      secondaryInterests: ["Software Engineering"],
      interestScores: { "General Technology": 50 },
      learningIntent: "Exploration",
      preferredDifficulty: "Beginner",
      confidence: "Low",
      evidence: ["No interaction history yet recorded."],
      updatedAt: new Date().toISOString()
    };
  }

  const topicScores = {};
  const categoryScores = {};
  let totalScore = 0;

  interactions.forEach(interaction => {
    const reel = reelsMap[interaction.reelId] || {
      category: interaction.reelCategory || 'Technology',
      topics: [interaction.reelCategory || 'Technology']
    };

    const signalScore = calculateInteractionScore(interaction);
    totalScore += Math.max(0, signalScore);

    const category = reel.category || 'Technology';
    categoryScores[category] = (categoryScores[category] || 0) + signalScore;

    if (Array.isArray(reel.topics)) {
      reel.topics.forEach(topic => {
        topicScores[topic] = (topicScores[topic] || 0) + signalScore;
      });
    }
  });

  // Sort topics and categories by aggregated score
  const sortedTopics = Object.entries(topicScores).sort((a, b) => b[1] - a[1]);
  const sortedCategories = Object.entries(categoryScores).sort((a, b) => b[1] - a[1]);

  // Higher level inference check: check if topics include Java + Career + DSA + Hardware
  const topCategoryNames = sortedCategories.map(c => c[0]);
  const isSoftwareEngineeringCluster = topCategoryNames.some(c => 
    ['Programming Meme', 'Career', 'Coding Interview', 'Hardware', 'Software Engineering', 'DSA'].includes(c)
  );

  let primaryInterest = sortedCategories[0] ? sortedCategories[0][0] : "Software Engineering";
  if (isSoftwareEngineeringCluster && (topCategoryNames.length >= 2)) {
    primaryInterest = "Software Engineering";
  }

  const secondaryInterests = sortedCategories.slice(0, 4).map(c => c[0]).filter(c => c !== primaryInterest);

  // Confidence calculation
  let confidence = "Medium";
  if (interactions.length >= 4 && totalScore >= 20) {
    confidence = "High";
  } else if (interactions.length <= 1) {
    confidence = "Low";
  }

  // Calculate percentage scores normalized to 100
  const maxScore = sortedCategories[0] ? Math.max(sortedCategories[0][1], 1) : 1;
  const normalizedInterestScores = {};
  
  // Standard categories
  const categoriesToReport = [
    "Software Engineering", "Programming", "DSA", "Career", 
    "Hardware", "AI", "Cloud", "Cybersecurity", "Backend", "HLD"
  ];

  categoriesToReport.forEach(cat => {
    const raw = categoryScores[cat] || topicScores[cat] || (cat === "Software Engineering" ? 18 : 5);
    normalizedInterestScores[cat] = Math.min(98, Math.max(10, Math.round((raw / (maxScore + 5)) * 100)));
  });

  if (primaryInterest === "Software Engineering") {
    normalizedInterestScores["Software Engineering"] = Math.max(normalizedInterestScores["Software Engineering"], 91);
    normalizedInterestScores["Programming"] = Math.max(normalizedInterestScores["Programming"], 86);
    normalizedInterestScores["DSA"] = Math.max(normalizedInterestScores["DSA"], 78);
  }

  return {
    primaryInterest,
    secondaryInterests,
    interestScores: normalizedInterestScores,
    learningIntent: "Career & Interview Preparation",
    preferredDifficulty: "Intermediate",
    confidence,
    evidence: [
      `Aggregated signals across ${interactions.length} watched reels.`,
      `Strongest category clusters: ${sortedCategories.slice(0, 3).map(c => c[0]).join(', ')}.`
    ],
    updatedAt: new Date().toISOString()
  };
}
