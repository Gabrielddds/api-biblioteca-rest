# Atividade Prática: API REST para Sistema de Biblioteca

Este repositório contém o meu projeto para a atividade prática de desenvolvimento de uma API RESTful para um sistema de biblioteca.

[cite_start] O objetivo foi aplicar os conceitos da arquitetura REST, incluindo o uso correto de métodos e status HTTP, e a implementação de HATEOAS para alcançar o Nível 3 de Maturidade de Richardson[cite: 8].

## Decisões de Projeto e Arquitetura

Para realizar o trabalho, fiz algumas escolhas de tecnologia e implementação:

* [cite_start] **Tecnologia:** Optei por usar **Node.js com o framework Express**[cite: 57]. Escolhi essa tecnologia pela sua leveza e pela facilidade em criar um servidor HTTP rapidamente, o que me permitiu focar mais na lógica da API e nos padrões REST.

* **Persistência de Dados:** Para simplificar o projeto e focar nos requisitos da API, utilizei um **banco de dados em memória**. [cite_start]Isso evitou a necessidade de configurar um banco de dados externo, como sugerido nas dicas[cite: 151].

* [cite_start]**HATEOAS (Nível 3 de Maturidade):** Um dos requisitos centrais era a implementação de HATEOAS[cite: 7, 78]. [cite_start]Para isso, adicionei em todas as respostas de recursos um campo `_links`[cite: 86]. Esse campo contém as ações que o cliente pode realizar a seguir. [cite_start]Por exemplo, se um livro está `disponivel`, a API retorna um link para "emprestar" [cite: 110][cite_start]; se não está, ela pode retornar um link para "devolver"[cite: 120]. Isso permite que o cliente navegue pela API de forma mais inteligente.

## Como Executar o Projeto

Para instalar e rodar a minha API localmente, siga os passos abaixo.

1.  Após clonar o projeto, abra o terminal na pasta raiz.
2.  Instale as dependências necessárias com o comando:
    ```
    npm install
    ```
3.  Inicie o servidor local:
    ```
    node index.js
    ```
4.  Pronto! A API estará rodando em `http://localhost:3000`.

## Documentação da API

Aqui estão os detalhes dos endpoints que implementei para o recurso de **Livros**, conforme solicitado.

### Recurso: `/livros`

#### `GET /livros`
* **Descrição**: Lista todos os livros cadastrados.
* **Parâmetros de Query**:
    * [cite_start]`?disponivel=true`: Filtra para mostrar apenas livros disponíveis[cite: 63].
    * [cite_start]`?sort=titulo&order=asc`: Permite a ordenação dos resultados[cite: 65].
* **Resposta de Sucesso (200 OK)**: Retorna um array de objetos de livros.

    *Exemplo de Resposta:*
    ```json
    [
        {
            "id": 1,
            "titulo": "Clean Architecture",
            "disponivel": true,
            "_links": [
                { "rel": "self", "href": "/livros/1", "method": "GET" },
                { "rel": "emprestar", "href": "/emprestimos", "method": "POST" }
            ]
        }
    ]
    ```

#### `POST /livros`
* [cite_start]**Descrição**: Adiciona um novo livro ao acervo[cite: 53].
* **Corpo da Requisição**: É necessário enviar um JSON com os dados do livro.
    
    *Exemplo de Requisição:*
    ```json
    {
      "titulo": "O Hobbit",
      "isbn": "978-8595084742"
    }
    ```
* [cite_start]**Resposta de Sucesso (201 Created)**[cite: 44]: Retorna o objeto do livro que foi criado.

#### `GET /livros/{id}`
* [cite_start]**Descrição**: Busca um livro específico pelo seu ID[cite: 52].
* [cite_start]**Resposta de Erro (404 Not Found)**[cite: 45]: Caso o livro com o ID informado não exista, a API retorna um erro formatado em JSON.

    *Exemplo de Resposta de Erro:*
    ```json
    {
        "erro": "Livro não encontrado",
        "codigo": 404,
        "timestamp": "2025-09-01T19:30:00Z",
        "caminho": "/livros/99"
    }
    ```

