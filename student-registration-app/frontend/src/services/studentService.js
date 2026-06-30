import api from './api';

// CRUD calls for the Student resource. The backend enforces RBAC; the UI
// simply calls these and surfaces errors.
const studentService = {
  async getAll() {
    const { data } = await api.get('/students');
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/students/${id}`);
    return data;
  },

  async create(student) {
    const { data } = await api.post('/students', student);
    return data;
  },

  async update(id, student) {
    const { data } = await api.put(`/students/${id}`, student);
    return data;
  },

  async remove(id) {
    await api.delete(`/students/${id}`);
  },
};

export default studentService;
