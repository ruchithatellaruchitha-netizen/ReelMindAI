import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { inMemoryStore } from '../config/firebaseAdmin.js';
import { buildStudentInterestProfile } from '../services/interestService.js';
import { generateRecommendation } from '../services/recommendationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const reelsFilePath = path.join(__dirname, '../sample-data/reels.json');

const getSampleReels = () => {
  try {
    const raw = fs.readFileSync(reelsFilePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
};

export const runDemoTrap = async (req, res) => {
  try {
    const studentId = 'demo-trap-student';
    const { testId = 'java' } = req.body || {};
    const sampleReels = getSampleReels();
    let trapInteractions = [];
    if (testId === 'java') {
      // Existing Java scenario
      trapInteractions = [
        {
          studentId,
          reelId: 'reel-trap-1',
          reelTitle: 'Java Developer Debugging Production at 2 AM',
          reelCategory: 'Programming Meme',
          action: 'viewed',
          watchPercentage: 95,
          liked: true,
          saved: true,
          rewatched: true,
          timestamp: new Date(Date.now() - 3600000 * 4).toISOString()
        },
        {
          studentId,
          reelId: 'reel-trap-2',
          reelTitle: 'Day in the Life of a Software Engineer',
          reelCategory: 'Career',
          action: 'viewed',
          watchPercentage: 92,
          liked: true,
          saved: true,
          rewatched: false,
          timestamp: new Date(Date.now() - 3600000 * 3).toISOString()
        },
        {
          studentId,
          reelId: 'reel-trap-3',
          reelTitle: 'Interviewer Asked Me Binary Search',
          reelCategory: 'Coding Interview',
          action: 'viewed',
          watchPercentage: 88,
          liked: false,
          saved: true,
          rewatched: true,
          timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
          studentId,
          reelId: 'reel-trap-4',
          reelTitle: 'MacBook vs Windows Laptop for Developers',
          reelCategory: 'Hardware',
          action: 'viewed',
          watchPercentage: 85,
          liked: false,
          saved: false,
          rewatched: false,
          timestamp: new Date(Date.now() - 3600000 * 1).toISOString()
        }
      ];
    } else if (testId === 'ai') {
      // AI hype scenario
      trapInteractions = [
        { studentId, reelId: 'reel-ai-1', reelTitle: 'AI News Today', reelCategory: 'AI News', action: 'viewed', watchPercentage: 95, liked: true, saved: true, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 5).toISOString() },
        { studentId, reelId: 'reel-ai-2', reelTitle: 'Machine Learning Tutorial', reelCategory: 'ML Tutorial', action: 'viewed', watchPercentage: 98, liked: true, saved: true, rewatched: true, timestamp: new Date(Date.now() - 3600000 * 4).toISOString() },
        { studentId, reelId: 'reel-ai-3', reelTitle: 'LLM Explanation', reelCategory: 'LLM', action: 'viewed', watchPercentage: 96, liked: true, saved: false, rewatched: true, timestamp: new Date(Date.now() - 3600000 * 3).toISOString() },
        { studentId, reelId: 'reel-ai-4', reelTitle: '10 AI Tools That Guarantee a Job', reelCategory: 'AI Hype', action: 'viewed', watchPercentage: 20, liked: false, saved: false, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
        { studentId, reelId: 'reel-ai-5', reelTitle: 'AI Coding Project Showcase', reelCategory: 'AI Project', action: 'viewed', watchPercentage: 94, liked: true, saved: true, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 1).toISOString() }
      ];
    } else if (testId === 'hardware') {
      // Developer hardware scenario
      trapInteractions = [
        { studentId, reelId: 'reel-hw-1', reelTitle: 'Best Laptop for Developers', reelCategory: 'Hardware', action: 'viewed', watchPercentage: 95, liked: true, saved: true, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 5).toISOString() },
        { studentId, reelId: 'reel-hw-2', reelTitle: 'Mac vs Windows for Developers', reelCategory: 'Hardware', action: 'viewed', watchPercentage: 93, liked: true, saved: true, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 4).toISOString() },
        { studentId, reelId: 'reel-hw-3', reelTitle: 'Best Monitor for Coding', reelCategory: 'Hardware', action: 'viewed', watchPercentage: 90, liked: true, saved: true, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 3).toISOString() },
        { studentId, reelId: 'reel-hw-4', reelTitle: 'Developer Setup Tour', reelCategory: 'Hardware', action: 'viewed', watchPercentage: 94, liked: true, saved: true, rewatched: true, timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
        { studentId, reelId: 'reel-hw-5', reelTitle: 'Gaming PC Benchmark', reelCategory: 'Gaming', action: 'viewed', watchPercentage: 30, liked: false, saved: false, rewatched: false, timestamp: new Date(Date.now() - 3600000 * 1).toISOString() }
      ];
    }

    // Store in memory (replace previous demo data for this student)
    inMemoryStore.interactions = inMemoryStore.interactions.filter(i => i.studentId !== studentId);
    inMemoryStore.interactions.push(...trapInteractions);

    const reelsMap = {};
    sampleReels.forEach(r => reelsMap[r.id] = r);

    const interestProfile = buildStudentInterestProfile(trapInteractions, reelsMap);
    inMemoryStore.interestProfiles.set(studentId, interestProfile);

    const recommendation = await generateRecommendation({
      studentId,
      interactions: trapInteractions,
      availableReels: sampleReels,
      interestProfile
    });
    inMemoryStore.recommendations.set(recommendation.id, recommendation);

    res.json({
      success: true,
      mode: 'Built-in Trap Simulation',
      testId,
      studentId,
      interactions: trapInteractions,
      interestProfile,
      recommendation,
      trapVerification: {
        keywordAvoided: 'Java',
        broaderInterestInferred: interestProfile.primaryInterest,
        isSuccess: interestProfile.primaryInterest !== 'Java' && recommendation.recommendedTechReel.category !== 'Programming Meme'
      }
    });
  } catch (err) {
    console.error('Error running trap demo:', err);
    res.status(500).json({ error: 'Failed to execute Built-in Trap simulation', details: err.message });
  }
};

export const runStandardDemo = async (req, res) => {
  try {
    const studentId = 'demo-standard-student';
    const sampleReels = getSampleReels();

    const standardInteractions = [
      {
        studentId,
        reelId: 'reel-rec-2',
        reelTitle: 'How REST APIs Work',
        reelCategory: 'Backend',
        action: 'viewed',
        watchPercentage: 90,
        liked: true,
        saved: true,
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        studentId,
        reelId: 'reel-rec-3',
        reelTitle: 'Cloud Computing Explained for Developers',
        reelCategory: 'Cloud',
        action: 'viewed',
        watchPercentage: 85,
        liked: true,
        saved: false,
        timestamp: new Date(Date.now() - 3600000 * 1).toISOString()
      }
    ];

    inMemoryStore.interactions = inMemoryStore.interactions.filter(i => i.studentId !== studentId);
    inMemoryStore.interactions.push(...standardInteractions);

    const reelsMap = {};
    sampleReels.forEach(r => reelsMap[r.id] = r);

    const interestProfile = buildStudentInterestProfile(standardInteractions, reelsMap);
    const recommendation = await generateRecommendation({
      studentId,
      interactions: standardInteractions,
      availableReels: sampleReels,
      interestProfile
    });

    res.json({
      success: true,
      mode: 'Standard Demo',
      studentId,
      interactions: standardInteractions,
      interestProfile,
      recommendation
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to run standard demo', details: err.message });
  }
};
