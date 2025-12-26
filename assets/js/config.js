const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000'
  : 'https://churn-predictor-backend-2n20.onrender.com';

console.log('🔗 API URL:', API_URL);