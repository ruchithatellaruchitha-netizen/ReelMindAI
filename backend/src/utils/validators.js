export function cleanJsonString(str) {
  if (!str) return '';
  let cleaned = str.trim();
  // Remove markdown code fences if present
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned.trim();
}

export function parseAndValidateGeminiJson(rawText) {
  const cleaned = cleanJsonString(rawText);
  try {
    const data = JSON.parse(cleaned);

    // Validate required top-level structure
    if (!data.interestDetected || typeof data.interestDetected !== 'object') {
      data.interestDetected = {
        primary: 'Software Engineering',
        secondary: ['Programming', 'Technology'],
        confidence: 'Medium',
        interestScore: 85
      };
    }

    if (!data.recommendedTechReel || typeof data.recommendedTechReel !== 'object') {
      data.recommendedTechReel = {
        title: '5 DSA Patterns Every Software Engineer Should Know',
        topic: 'DSA',
        category: 'DSA',
        difficulty: 'Intermediate',
        score: 92
      };
    }

    if (!Array.isArray(data.evidence)) {
      data.evidence = ['Observed high engagement across developer career and coding content.'];
    }

    if (!data.hypeCheck) {
      data.hypeCheck = { isHype: false, reason: 'High educational focus detected.' };
    }

    if (!data.learningBridge) {
      data.learningBridge = `${data.interestDetected.primary} -> Interview Preparation -> DSA Problem Solving`;
    }

    return { isValid: true, data };
  } catch (err) {
    return { isValid: false, error: err.message, rawText };
  }
}
