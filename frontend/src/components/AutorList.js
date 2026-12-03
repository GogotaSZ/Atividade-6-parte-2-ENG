import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { autorService } from '../services/api';

export default function AutorList() {
  const [itens, setItens] = useState(null);
  const [erro, setErro] = useState('');
  useEffect(() => {
    autorService.listar().then(({ data }) => setItens(data))
      .catch(() => setErro('Falha ao carregar a lista.'));
  }, []);

  async function excluir(item) {
    if (!window.confirm(`Excluir “${item.nome}”?`)) return;
    try {
      await autorService.deletar(item.id);
      setItens(atuais => atuais.filter(outro => outro.id !== item.id));
      setErro('');
    } catch (falha) {
      setErro(falha.response?.status === 409 ? 'Exclua primeiro os livros deste autor.' : 'Falha ao excluir o autor.');
    }
  }

  return <>
    <div className="toolbar"><h1>Autores</h1><Link className="primary" to="/autores/novo">Novo autor</Link></div>
    {erro && <p role="alert">{erro}</p>}
    {itens === null ? (!erro && <p>Carregando…</p>) : itens.length === 0 ? <p>Nenhum autor cadastrado.</p> :
      <div className="scroll"><table><thead><tr><th>Nome</th><th>Nacionalidade</th><th>Nascimento</th><th>Ações</th></tr></thead>
        <tbody>{itens.map(item => <tr key={item.id}>
          <td>{item.nome ?? '—'}</td>
          <td>{item.nacionalidade ?? '—'}</td>
          <td>{item.dataNascimento ?? '—'}</td>
          <td><div className="actions"><Link to={`/autores/editar/${item.id}`}>Editar</Link>
            <button className="delete" onClick={() => excluir(item)}>Excluir</button></div></td>
        </tr>)}</tbody>
      </table></div>}
  </>;
}
