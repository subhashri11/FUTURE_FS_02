import api from './api';

const getLeads = async (params) => {
  const { data } = await api.get('/leads', { params });
  return data;
};

const getLeadById = async (id) => {
  const { data } = await api.get(`/leads/${id}`);
  return data;
};

const createLead = async (payload) => {
  const { data } = await api.post('/leads', payload);
  return data;
};

const updateLead = async (id, payload) => {
  const { data } = await api.put(`/leads/${id}`, payload);
  return data;
};

const deleteLead = async (id) => {
  const { data } = await api.delete(`/leads/${id}`);
  return data;
};

const addNote = async (id, payload) => {
  const { data } = await api.post(`/leads/${id}/note`, payload);
  return data;
};

const deleteNote = async (id, noteId) => {
  const { data } = await api.delete(`/leads/${id}/note/${noteId}`);
  return data;
};

export default { getLeads, getLeadById, createLead, updateLead, deleteLead, addNote, deleteNote };
