import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

function recurso(path) {
  return {
    listar: () => api.get(path),
    buscar: id => api.get(`${path}/${id}`),
    criar: dados => api.post(path, dados),
    atualizar: (id, dados) => api.put(`${path}/${id}`, dados),
    deletar: id => api.delete(`${path}/${id}`)
  };
}

export const autorService = recurso('/autores');
export const livroService = recurso('/livros');
