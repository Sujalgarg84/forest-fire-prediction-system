import api from './api';

export const incidentService = {
  getAllIncidents: async () => {
    const response = await api.get('/incidents');
    return response.data;
  },

  getIncidentById: async (id) => {
    const response = await api.get(`/incidents/${id}`);
    return response.data;
  },

  reportIncident: async (formData) => {
    // Requires multipart/form-data
    const response = await api.post('/incidents', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateIncidentStatus: async (id, statusData) => {
    // statusData should be { status: '...', remark: '...' }
    const response = await api.put(`/incidents/${id}/status`, statusData);
    return response.data;
  },

  assignOfficer: async (incidentId, officerId) => {
    const response = await api.put(`/incidents/${incidentId}/assign/${officerId}`);
    return response.data;
  },

  getIncidentUpdates: async (incidentId) => {
    const response = await api.get(`/incidents/${incidentId}/updates`);
    return response.data;
  }
};
