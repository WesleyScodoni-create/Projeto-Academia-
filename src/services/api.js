import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const alunosAPI = {
  listarTodos: () => api.get('/alunos'),
  listarAtivos: () => api.get('/alunos/ativos'),
  buscarPorId: (id) => api.get(`/alunos/${id}`),
  criar: (aluno) => api.post('/alunos', aluno),
  atualizar: (id, aluno) => api.put(`/alunos/${id}`, aluno),
  deletar: (id) => api.delete(`/alunos/${id}`)
};

export const planosAPI = {
  listarTodos: () => api.get('/planos'),
  buscarPorId: (id) => api.get(`/planos/${id}`),
  criar: (plano) => api.post('/planos', plano),
  atualizar: (id, plano) => api.put(`/planos/${id}`, plano),
  deletar: (id) => api.delete(`/planos/${id}`)
};

export default api;