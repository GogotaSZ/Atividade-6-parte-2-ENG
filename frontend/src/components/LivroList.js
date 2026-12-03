import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { livroService } from '../services/api';

export default function LivroList() {
  const [itens, setItens] = useState(null);
  const [erro, setErro] = useState('');
  useEffect(() => {
    livroService.listar().then(({ data }) => setItens(data))
      .catch(() => setErro('Falha ao carregar a lista.'));
  }, []);

  async function excluir(item) {
    if (!window.confirm(`Excluir “${item.titulo}”?`)) return;
    try {
      await livroService.deletar(item.id);
      setItens(atuais => atuais.filter(outro => outro.id !== item.id));
      setErro('');
    } catch (falha) {
      setErro('Falha ao excluir o livro.');
    }
  }

  return <>
    <div className="toolbar"><h1>Livros</h1><Link className="primary" to="/livros/novo">Novo livro</Link></div>
    {erro && <p role="alert">{erro}</p>}
    {itens === null ? (!erro && <p>Carregando…</p>) : itens.length === 0 ? <p>Nenhum livro cadastrado.</p> :
      <div className="scroll"><table><thead><tr><th>Título</th><th>ISBN</th><th>Ano de publicação</th><th>Gênero</th><th>Autor</th><th>Ações</th></tr></thead>
        <tbody>{itens.map(item => <tr key={item.id}>
          <td>{item.titulo ?? '—'}</td>
          <td>{item.isbn ?? '—'}</td>
          <td>{item.anoPublicacao ?? '—'}</td>
          <td>{item.genero ?? '—'}</td>
          <td>{item.autor.nome ?? '—'}</td>
          <td><div className="actions"><Link to={`/livros/editar/${item.id}`}>Editar</Link>
            <button className="delete" onClick={() => excluir(item)}>Excluir</button></div></td>
        </tr>)}</tbody>
      </table></div>}
  </>;
}
