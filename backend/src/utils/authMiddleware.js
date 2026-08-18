import { auth, isFirebaseInitialized } from '../config/firebaseAdmin.js';

export const verifyAuthToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // If authorization header is missing, check if demo header or query is present
    if (req.headers['x-demo-user'] || req.query.demo === 'true') {
      req.user = {
        uid: req.headers['x-demo-user'] || 'demo-student-123',
        email: 'demo@learnreel.ai',
        name: 'Demo Student'
      };
      return next();
    }
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid Authorization header' });
  }

  const token = authHeader.split('Bearer ')[1];

  // Support demo token for offline testing without real Firebase Auth tokens
  if (token.startsWith('demo-token-') || token === 'demo-mode' || !isFirebaseInitialized) {
    const studentId = token.replace('demo-token-', '') || 'demo-student-123';
    req.user = {
      uid: studentId,
      email: `${studentId}@learnreel.ai`,
      name: 'Demo Student'
    };
    return next();
  }

  try {
    const decodedToken = await auth.verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      name: decodedToken.name || decodedToken.email?.split('@')[0] || 'Student'
    };
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error.message);
    // Allow fallback if token error occurs during local test
    if (token.startsWith('demo')) {
      req.user = { uid: token, email: 'demo@learnreel.ai', name: 'Demo Student' };
      return next();
    }
    return res.status(401).json({ error: 'Unauthorized: Invalid authentication token' });
  }
};
