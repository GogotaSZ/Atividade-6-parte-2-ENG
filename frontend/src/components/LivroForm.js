import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { autorService, livroService } from '../services/api';

const vazio = { titulo: '', isbn: '', anoPublicacao: '', genero: '', autor: '' };

export default function LivroForm() {
  const { id } = useParams();
  const navegar = useNavigate();
  const [dados, setDados] = useState(vazio);
  const [pronto, setPronto] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [autores, setAutores] = useState([]);

  useEffect(() => {
    let ativo = true;
    setPronto(false);
    setErro('');
    async function carregar() {
      try {
        const lista = await autorService.listar();
        if (ativo) setAutores(lista.data);
        const item = id ? (await livroService.buscar(id)).data : vazio;
        if (ativo) {
          setDados({ titulo: item.titulo ?? '', isbn: item.isbn ?? '', anoPublicacao: item.anoPublicacao ?? '', genero: item.genero ?? '', autor: item.autor?.id ?? '' });
          setPronto(true);
        }
      } catch {
        if (ativo) setErro('Falha ao carregar o formulário.');
      }
    }
    carregar();
    return () => { ativo = false; };
  }, [id]);

  function alterar(evento) {
    const { name, value } = evento.target;
    setDados(atuais => ({ ...atuais, [name]: value }));
  }

  async function salvar(evento) {
    evento.preventDefault();
    setSalvando(true);
    setErro('');
    const payload = { ...dados, anoPublicacao: dados.anoPublicacao === '' ? null : Number(dados.anoPublicacao), autor: { id: Number(dados.autor) } };
    try {
      if (id) await livroService.atualizar(id, payload);
      else await livroService.criar(payload);
      navegar('/livros');
    } catch {
      setErro('Falha ao salvar. Confira os campos e tente novamente.');
      setSalvando(false);
    }
  }

  return <>
    <h1>{id ? 'Editar' : 'Novo'} livro</h1>
    {erro && <p role="alert">{erro}</p>}
    {pronto && <form onSubmit={salvar}>
      <label>Título<input name="titulo" type="text" maxLength={200} required value={dados.titulo} onChange={alterar} /></label>
      <label>ISBN<input name="isbn" type="text" maxLength={20} value={dados.isbn} onChange={alterar} /></label>
      <label>Ano de publicação<input name="anoPublicacao" type="number" value={dados.anoPublicacao} onChange={alterar} /></label>
      <label>Gênero<input name="genero" type="text" maxLength={50} value={dados.genero} onChange={alterar} /></label>
      <label>Autor<select name="autor" value={dados.autor} onChange={alterar} required>
        <option value="">Selecione um autor</option>
        {autores.map(autor => <option key={autor.id} value={autor.id}>{autor.nome}</option>)}
      </select></label>
      {autores.length === 0 && <Link to="/autores/novo">Cadastrar o primeiro autor</Link>}
      <div className="actions"><button className="primary" disabled={salvando}>Salvar</button><Link to="/livros">Cancelar</Link></div>
    </form>}
  </>;
}
