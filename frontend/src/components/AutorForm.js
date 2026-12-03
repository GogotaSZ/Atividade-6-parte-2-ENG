import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { autorService } from '../services/api';

const vazio = { nome: '', nacionalidade: '', dataNascimento: '' };

export default function AutorForm() {
  const { id } = useParams();
  const navegar = useNavigate();
  const [dados, setDados] = useState(vazio);
  const [pronto, setPronto] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    setPronto(false);
    setErro('');
    async function carregar() {
      try {
        const item = id ? (await autorService.buscar(id)).data : vazio;
        if (ativo) {
          setDados({ nome: item.nome ?? '', nacionalidade: item.nacionalidade ?? '', dataNascimento: item.dataNascimento ?? '' });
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
    const payload = { ...dados, dataNascimento: dados.dataNascimento || null };
    try {
      if (id) await autorService.atualizar(id, payload);
      else await autorService.criar(payload);
      navegar('/autores');
    } catch {
      setErro('Falha ao salvar. Confira os campos e tente novamente.');
      setSalvando(false);
    }
  }

  return <>
    <h1>{id ? 'Editar' : 'Novo'} autor</h1>
    {erro && <p role="alert">{erro}</p>}
    {pronto && <form onSubmit={salvar}>
      <label>Nome<input name="nome" type="text" maxLength={100} required value={dados.nome} onChange={alterar} /></label>
      <label>Nacionalidade<input name="nacionalidade" type="text" maxLength={50} value={dados.nacionalidade} onChange={alterar} /></label>
      <label>Nascimento<input name="dataNascimento" type="date" value={dados.dataNascimento} onChange={alterar} /></label>
      <div className="actions"><button className="primary" disabled={salvando}>Salvar</button><Link to="/autores">Cancelar</Link></div>
    </form>}
  </>;
}
