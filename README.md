# Biblioteca Web

Laboratório de Engenharia de Software, atividade 6, parte 2. O catálogo permite cadastrar autores e associar cada livro a um autor. O vínculo pode ser alterado ao editar o livro. Para excluir um autor, exclua ou transfira seus livros primeiro.

| Camada | Tecnologias |
| --- | --- |
| API | Java 17, Spring Boot 3.2.12, Maven, Spring Web, JPA, Validation e Lombok |
| Dados | PostgreSQL 15 em desenvolvimento e H2 nos testes de integração |
| Interface | React 18, React Router 6, Axios, react-scripts 5, Node 20 e npm |
| Testes e entrega | JUnit 5, Mockito, MockMvc, GitHub Actions, Docker Compose e Nginx |

## Divisão de trabalho prevista

| Responsável | Branch | Escopo |
| --- | --- | --- |
| DEV 1 | `feature/autores` | Entidade Autor, repositório, controller, testes, lista e formulário |
| DEV 2 | `feature/livros` | Entidade Livro, vínculo com Autor, repositório, controller, testes, lista e formulário |
| Dupla | Arquivos comuns | Integração, navegação, infraestrutura, CI e revisão cruzada |

## Estrutura

- `backend/src/main/java/com/biblioteca` contém as entidades, repositórios e controllers.
- `backend/src/test` contém os testes MVC, o teste de integração e a configuração H2.
- `frontend/src/components` contém as listas e formulários. O cliente HTTP fica em `frontend/src/services/api.js`.
- `docker-compose.yml` integra os Dockerfiles de cada camada. O Nginx entrega o React e encaminha as chamadas da API.
- `.github/workflows/ci-cd.yml` executa testes e build em pushes e PRs para main.

## Executar

Na raiz, com Docker Desktop ativo e o lockfile em `frontend`, execute:

```sh
docker compose up -d --build
docker compose ps
```

Abra [Biblioteca Web](http://localhost:3000), cadastre um autor e selecione-o em **Livros → Novo livro**. O PostgreSQL atende na porta 5432, com banco `biblioteca_db` e usuário e senha locais `postgres`. Para parar os serviços e preservar o catálogo, use `docker compose down`.

Para desenvolvimento, suba apenas o banco com `docker compose up -d postgres`. Em um terminal dentro de `backend`, execute `mvn spring-boot:run`. Em outro, dentro de `frontend`, execute `npm ci` e `npm start`.

## Testes

Em `backend`, rode `mvn test "-Dtest=*ControllerTest"` para testar os controllers ou `mvn test` para incluir a integração. O teste de integração cria um autor e um livro pela API e consulta o livro salvo para conferir o vínculo.

Em `frontend`, rode `npm ci`, `npm test -- --watchAll=false --passWithNoTests` e `npm run build`.

Com a API em execução, este exemplo de aceitação para PowerShell usa o ID realmente devolvido pelo servidor:

```powershell
$api = 'http://localhost:8080/api'
$autor = Invoke-RestMethod "$api/autores" -Method Post -ContentType 'application/json' -Body '{"nome":"Machado de Assis"}'
$livro = @{ titulo = 'Dom Casmurro'; anoPublicacao = 1899; autor = @{ id = $autor.id } } | ConvertTo-Json
$resposta = Invoke-WebRequest "$api/livros" -Method Post -ContentType 'application/json' -Body $livro
$resposta.StatusCode
$resposta.Content
```

O resultado esperado é HTTP 201 com o título e o autor no corpo da resposta.

## Entregáveis para o professor

| Entregável | Como conferir |
| --- | --- |
| Projeto | Link do repositório acessível ao professor ou ZIP sem node_modules e target |
| Histórico da dupla | Duas branches feature e dois PRs para main, cada um revisado pelo colega com comentário e merge |
| Testes | Print do terminal com os testes e BUILD SUCCESS |
| Interface | Quatro prints, um da lista e um do formulário de cada recurso. Mostrar o seletor de autor no formulário de livro |
| API | Print da criação de um livro, com status 201 e autor vinculado |
| Integração contínua | Print da aba Actions com os jobs test-backend e test-frontend verdes |
| Infraestrutura e documentação | Compose com os três serviços, dois Dockerfiles e este README |
