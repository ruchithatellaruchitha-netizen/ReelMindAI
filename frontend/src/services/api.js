import { auth } from './firebase';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const getAuthHeaders = async () => {
  const headers = { 'Content-Type': 'application/json' };
  try {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (err) {
    console.error('Error attaching Firebase Auth ID Token:', err);
  }
  return headers;
};

export const api = {
  // Reels Catalog
  async getReels() {
    const res = await fetch(`${BASE_URL}/reels`);
    return res.json();
  },

  async getReelById(id) {
    const res = await fetch(`${BASE_URL}/reels/${id}`);
    return res.json();
  },

  async seedReels() {
    const res = await fetch(`${BASE_URL}/reels/seed`, { method: 'POST' });
    return res.json();
  },

  async createDynamicReel(data = {}) {
    const res = await fetch(`${BASE_URL}/reels/dynamic`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Interactions (Pure Firebase Auth User)
  async recordInteraction(data) {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BASE_URL}/interactions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getInteractions() {
    // Public endpoint; no auth headers needed
    const res = await fetch(`${BASE_URL}/interactions`);
    return res.json();
  },

  // Interests (Pure Firebase Auth User)
  async analyzeInterest() {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BASE_URL}/analyze-interest`, {
      method: 'POST',
      headers
    });
    return res.json();
  },

  async getInterestProfile(studentId = '') {
    const headers = await getAuthHeaders();
    const endpoint = studentId ? `${BASE_URL}/interests/${studentId}` : `${BASE_URL}/interests/me`;
    const res = await fetch(endpoint, { headers });
    return res.json();
  },

  // Recommendations (Pure Firebase Auth User)
  async getRecommendation() {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BASE_URL}/recommend`, {
      method: 'POST',
      headers
    });
    return res.json();
  },

  async getRecommendationHistory(studentId = '') {
    const headers = await getAuthHeaders();
    const endpoint = studentId ? `${BASE_URL}/recommendations/${studentId}` : `${BASE_URL}/recommendations/me`;
    const res = await fetch(endpoint, { headers });
    return res.json();
  },

  // Built-in Trap Simulation Test
  async runBuiltInTrapDemo(testId = 'java') {
    const headers = await getAuthHeaders();
    const res = await fetch(`${BASE_URL}/demo/trap`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ testId })
    });
    return res.json();
  }
};
