import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.post('/auth/login', {email: 'admin@darshan.ac.in', password: 'Admin@123'})
  .then(res => console.log('Login success:', Object.keys(res.data)))
  .catch(err => console.error('Login error:', err.response?.data || err.message));
