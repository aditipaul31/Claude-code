import api from './api';

// Auth-related API calls kept separate from UI/state logic.
const authService = {
  async login(username, password) {
    const { data } = await api.post('/auth/login', { username, password });
    return data; // { token, username, email, role }
  },

  async register(username, email, password) {
    const { data } = await api.post('/auth/register', { username, email, password });
    return data; // { token, username, email, role }
  },
};

export default authService;
