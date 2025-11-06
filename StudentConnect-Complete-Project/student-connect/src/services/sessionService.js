import api from './api';

export const sessionService = {
  getTeacherSessions: async (teacherId) => {
    try {
      const response = await api.get(`/sessions/teacher/${teacherId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getStudentSessions: async (studentId) => {
    try {
      const response = await api.get(`/sessions/student/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createSession: async (sessionData) => {
    try {
      const response = await api.post('/sessions', sessionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateSessionStatus: async (sessionId, status) => {
    try {
      const response = await api.put(`/sessions/${sessionId}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};