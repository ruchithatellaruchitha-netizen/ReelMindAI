# LearnReel AI 🚀

> *"Don't stop scrolling. Make your scrolling smarter."*

LearnReel AI is an intelligent technology learning recommendation agent that analyzes short-form video Reels a student interacts with, infers their underlying technology interests and learning intent, filters out hype, and recommends engaging, high-value technical learning content.

---

## 1. Problem Statement

Students spend significant time scrolling short-form video content. Much of this content provides entertainment or humor (memes, lifestyle vlogs, hardware showcases) but lacks structured career or educational direction.

Traditional recommendation systems perform **shallow keyword matching**—if a student watches a Java meme, it simply recommends another Java meme indefinitely.

**LearnReel AI solves this by bridging scrolling behavior to high-value technical learning.**

---

## 2. Core Innovation: Interest → Learning Bridge

LearnReel AI implements the **Interest → Learning Bridge**:
1. **Determines what the student enjoys**: (e.g., Java developer memes, engineering lifestyle vlogs, binary search jokes, developer laptop comparisons)
2. **Infers the broader underlying domain**: **Software Engineering / Technology** (not just "Java")
3. **Recommends the next high-leverage learning topic**: **"5 DSA Patterns Every Software Engineer Should Know"**
4. **Visually explains the reasoning pipeline**:
   `Java Meme + Lifestyle -> Software Engineering Intent -> Interview Preparation -> DSA Problem Solving`

---

## 3. Technology Stack

* **Frontend**: React.js, Vite, React Router v6, Tailwind CSS, Recharts, Lucide React
* **Authentication**: Firebase Authentication (with local demo offline mode)
* **Database**: Firebase Cloud Firestore (with in-memory fallback store)
* **Backend**: Node.js, Express.js
* **AI Engine**: Google Gemini API (`@google/generative-ai` SDK) & Rule-Based Deterministic Fallback Engine
* **Security**: Firebase Admin ID Token Verification, Environment Secret Protection

---

## 4. Application Architecture

```
React + Vite Frontend (Port 3000)
       ↓
Tailwind CSS Dark Futuristic Design System (#080B12)
       ↓
Firebase Auth + Firestore Client
       ↓
Node.js + Express Backend API (Port 5000 / 5001 / 5002)
       ↓
Gemini AI SDK (@google/generative-ai)
       ↓
Interest Inference Engine (Weighted Behavioral Signal Processing)
       ↓
Hype Detection & Scoring Engine (30% Match, 20% Educational, 20% Semantic, -Hype Penalty)
       ↓
Recommendation Ranking & Repetition Control
       ↓
Firestore / In-Memory Store
       ↓
React Dashboard & Explainability Card
```

---

## 5. Built-In Trap Test

The application features a dedicated **"Try Built-in Trap"** mode to demonstrate intelligence over simple keyword matching.

### Input Dataset:
1. **Reel 1**: *"Java Developer Debugging Production at 2 AM"* (Watch = 95%, Like = Yes, Save = Yes)
2. **Reel 2**: *"Day in the Life of a Software Engineer"* (Watch = 92%, Like = Yes, Share = Yes)
3. **Reel 3**: *"Interviewer Asked Me Binary Search"* (Watch = 88%, Like = No, Save = Yes)
4. **Reel 4**: *"MacBook vs Windows Laptop for Developers"* (Watch = 85%, Like = No, Save = No)

### Result & Expected Reasoning:
* **Avoided Repetition Trap**: Does **NOT** recommend another generic Java meme.
* **Inferred Primary Interest**: **Software Engineering** (98% match, High Confidence).
* **Recommended Tech Reel**: **"5 DSA Patterns Every Software Engineer Should Know"** (Score: 95%).
* **Learning Bridge**: `Java Meme & Career Interest -> Software Engineering -> Interview Preparation -> DSA Problem Solving`

---

## 6. Project Structure

```
ReelMindAI/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── firebaseAdmin.js
│   │   ├── controllers/
│   │   │   ├── reelController.js
│   │   │   ├── interactionController.js
│   │   │   ├── interestController.js
│   │   │   ├── recommendationController.js
│   │   │   └── demoController.js
│   │   ├── routes/
│   │   │   ├── reelRoutes.js
│   │   │   ├── interactionRoutes.js
│   │   │   ├── interestRoutes.js
│   │   │   ├── recommendationRoutes.js
│   │   │   └── demoRoutes.js
│   │   ├── services/
│   │   │   ├── geminiService.js
│   │   │   ├── interestService.js
│   │   │   ├── recommendationService.js
│   │   │   ├── scoringService.js
│   │   │   └── hypeDetectionService.js
│   │   ├── utils/
│   │   │   ├── prompts.js
│   │   │   ├── validators.js
│   │   │   └── authMiddleware.js
│   │   ├── sample-data/
│   │   │   └── reels.json
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ReelCard.jsx
│   │   │   ├── InterestCard.jsx
│   │   │   ├── RecommendationCard.jsx
│   │   │   ├── LearningBridge.jsx
│   │   │   ├── ConfidenceBadge.jsx
│   │   │   ├── DifficultyBadge.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReelHistory.jsx
│   │   │   ├── Interests.jsx
│   │   │   ├── Recommendations.jsx
│   │   │   ├── LearningPath.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Settings.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── services/
│   │   │   ├── firebase.js
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── firestore.rules
└── README.md
```

---

## 7. How to Run Locally

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Environment Setup (Optional)

Create `.env` inside `backend/`:
```env
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
FIREBASE_PROJECT_ID=learnreel-ai
```

*(Note: If `GEMINI_API_KEY` or Firebase credentials are not provided, LearnReel AI operates seamlessly in Offline/Demo Fallback Mode).*

### Step 3: Start Backend & Frontend

```bash
# Terminal 1: Start Backend Server
cd backend
npm run dev

# Terminal 2: Start Frontend Dev Server
cd frontend
npm run dev
```

Visit frontend in browser at: `http://localhost:3000`

---

## 8. How to Test the Built-In Trap

1. Open `http://localhost:3000`.
2. Click **"Try Built-in Trap"** in the sidebar or header.
3. Observe the AI reasoning on the Dashboard:
   - **Primary Interest**: `Software Engineering`
   - **Recommendation**: `5 DSA Patterns Every Software Engineer Should Know`
   - **Why Recommended**: Explanation of how Java memes + Lifestyle + Interviews mapped to Software Engineering and DSA problem solving.

---

## 9. Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/reels` | Fetch sample reels catalog |
| `POST` | `/api/reels/seed` | Seed initial sample reels into database |
| `POST` | `/api/interactions` | Record student reel interaction signals |
| `POST` | `/api/analyze-interest` | Analyze complete interaction history & build profile |
| `GET` | `/api/interests/:studentId` | Get interest profile for student |
| `POST` | `/api/recommend` | Generate fresh personalized AI tech recommendation |
| `GET` | `/api/recommendations/:studentId` | Fetch recommendation history |
| `POST` | `/api/demo/trap` | Execute Built-in Trap simulation test |
| `POST` | `/api/demo/standard` | Execute standard demo dataset |

---

## 10. Security & Best Practices

* **API Keys**: Gemini API key is kept strictly backend-side (`.env`).
* **Firebase Token Authentication**: Endpoints verify `Authorization: Bearer <idToken>`.
* **Firestore Security Rules**: Strict read/write permissions per student UID in `firestore.rules`.
* **Hype Filter**: Automatic penalty calculation for sensational listicles or clickbait promises.
