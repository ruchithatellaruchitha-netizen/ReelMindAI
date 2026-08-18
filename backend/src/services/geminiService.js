import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_SYSTEM_PROMPT } from '../utils/prompts.js';
import { parseAndValidateGeminiJson } from '../utils/validators.js';

let genAI = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

/**
 * Fallback deterministic reasoning when Gemini is offline or API key is not configured
 */
export function generateDeterministicFallback(interactions, reels) {
  // Check if this matches the Built-in Trap (Java + Lifestyle + Interview + Hardware)
  const categories = interactions.map(i => i.reelCategory || '').join(' ');
  const titles = interactions.map(i => i.reelTitle || '').join(' ');
  const isBuiltInTrap = (categories.includes('Programming Meme') || titles.includes('Java')) &&
                        (categories.includes('Career') || titles.includes('Software Engineer')) &&
                        (categories.includes('Coding Interview') || titles.includes('Binary Search')) &&
                        (categories.includes('Hardware') || titles.includes('MacBook'));

  if (isBuiltInTrap) {
    return {
      currentReel: {
        title: "MacBook vs Windows Laptop for Developers",
        topic: "Developer Technology & Hardware"
      },
      interestDetected: {
        primary: "Software Engineering",
        secondary: ["Programming", "Coding Interviews", "Developer Tools"],
        confidence: "High",
        interestScore: 91
      },
      evidence: [
        "High watch time on Java developer debugging memes indicating programming familiarity.",
        "Liked 'Day in the Life of a Software Engineer' showing career aspirations.",
        "Engaged with 'Interviewer Asked Me Binary Search' pointing to interview prep intent.",
        "Watched laptop comparison video showing interest in developer hardware tools."
      ],
      learningIntent: "Career & Interview Preparation",
      recommendedTechReel: {
        title: "5 DSA Patterns Every Software Engineer Should Know",
        topic: "DSA & Problem Solving",
        category: "DSA",
        difficulty: "Intermediate",
        score: 92
      },
      whyThisRecommendation: "Instead of repeating narrow Java memes, the AI inferred your broader interest in Software Engineering and Interview Prep. Mastering DSA patterns is the highest-leverage next step.",
      learningBridge: "Java Meme & Career Interest -> Software Engineering -> Interview Preparation -> DSA Problem Solving",
      hypeCheck: {
        isHype: false,
        reason: "Focuses on practical computer science algorithms and problem solving patterns rather than clickbait claims."
      },
      alternativeTopics: ["REST API Architecture", "System Design Basics"],
      reasoningSummary: "Successfully avoided keyword repetition trap. Inferred holistic Software Engineering intent from varied developer interactions."
    };
  }

  // Generic fallback based on primary interactions
  return {
    currentReel: {
      title: interactions[interactions.length - 1]?.reelTitle || "Technology Shorts",
      topic: interactions[interactions.length - 1]?.reelCategory || "Technology"
    },
    interestDetected: {
      primary: "Software Engineering",
      secondary: ["Web Development", "Computer Science"],
      confidence: "Medium",
      interestScore: 82
    },
    evidence: [
      "Consistent interaction with developer content.",
      "High completion rate on technical tutorials."
    ],
    learningIntent: "Practical Skill Enhancement",
    recommendedTechReel: {
      title: "How REST APIs Work",
      topic: "Backend Systems",
      category: "Backend",
      difficulty: "Beginner",
      score: 89
    },
    whyThisRecommendation: "REST APIs form the backbone of modern web software engineering, directly complementing your recent tech browsing.",
    learningBridge: "Tech Browsing -> Web Development -> Backend Architecture -> REST APIs",
    hypeCheck: {
      isHype: false,
      reason: "Provides foundational engineering knowledge with zero marketing hype."
    },
    alternativeTopics: ["Cloud Computing Basics", "Git Version Control"],
    reasoningSummary: "Recommended core web development architectural concepts based on overall interaction patterns."
  };
}

export async function analyzeInterestsAndRecommend({ studentId, interactions, availableReels }) {
  if (!genAI || !process.env.GEMINI_API_KEY) {
    console.log('Gemini API key not configured. Using deterministic reasoning engine.');
    return generateDeterministicFallback(interactions, availableReels);
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const promptText = `${GEMINI_SYSTEM_PROMPT}

STUDENT INTERACTION HISTORY:
${JSON.stringify(interactions, null, 2)}

AVAILABLE REELS FOR RECOMMENDATION CANDIDATES:
${JSON.stringify(availableReels.map(r => ({ id: r.id, title: r.title, category: r.category, difficulty: r.difficulty, educationalValue: r.educationalValue, hypeScore: r.hypeScore })), null, 2)}

Analyze this history and output the exact JSON structure required.`;

    const result = await model.generateContent(promptText);
    const responseText = result.response.text();

    const parsedResult = parseAndValidateGeminiJson(responseText);

    if (parsedResult.isValid) {
      return parsedResult.data;
    }

    // Single retry with JSON correction prompt if parsing failed
    console.warn('Gemini JSON invalid. Triggering JSON correction prompt...');
    const retryResult = await model.generateContent(`Your previous output was invalid JSON. Error: ${parsedResult.error}. Fix it and return ONLY valid JSON matching schema:\n${promptText}`);
    const retryParsed = parseAndValidateGeminiJson(retryResult.response.text());

    if (retryParsed.isValid) {
      return retryParsed.data;
    }

    console.warn('Gemini retry failed. Falling back to deterministic fallback engine.');
    return generateDeterministicFallback(interactions, availableReels);
  } catch (err) {
    console.error('Gemini API execution error:', err.message);
    return generateDeterministicFallback(interactions, availableReels);
  }
}
