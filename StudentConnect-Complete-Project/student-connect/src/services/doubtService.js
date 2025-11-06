import api from './api';

export const doubtService = {
  getAllDoubts: async () => {
    try {
      const response = await api.get('/doubts');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getStudentDoubts: async (studentId) => {
    try {
      const response = await api.get(`/doubts/student/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getUnansweredDoubts: async () => {
    try {
      const response = await api.get('/doubts/unanswered');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  postDoubt: async (doubtData) => {
    try {
      const response = await api.post('/doubts', doubtData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  answerDoubt: async (doubtId, answer) => {
    try {
      const response = await api.put(`/doubts/${doubtId}/answer`, { answer });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  toggleSaveDoubt: async (doubtId) => {
    try {
      const response = await api.put(`/doubts/${doubtId}/save`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteDoubt: async (doubtId) => {
    try {
      const response = await api.delete(`/doubts/${doubtId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};