# Atividade Prática: API REST para Sistema de Biblioteca

Este repositório contém o meu projeto para a atividade prática de desenvolvimento de uma API RESTful para um sistema de biblioteca.

O objetivo foi aplicar os conceitos da arquitetura REST, incluindo o uso correto de métodos e status HTTP, e a implementação de HATEOAS para alcançar o Nível 3 de Maturidade de Richardson.

## Decisões de Projeto e Arquitetura

Para realizar o trabalho, fiz algumas escolhas de tecnologia e implementação:

 **Tecnologia:** Optei por usar **Node.js com o framework Express**. Escolhi essa tecnologia pela sua leveza e pela facilidade em criar um servidor HTTP rapidamente, o que me permitiu focar mais na lógica da API e nos padrões REST.

* **Persistência de Dados:** Para simplificar o projeto e focar nos requisitos da API, utilizei um **banco de dados em memória**. Isso evitou a necessidade de configurar um banco de dados externo, como sugerido nas dicas.

**HATEOAS (Nível 3 de Maturidade):** Um dos requisitos centrais era a implementação de HATEOASPara isso, adicionei em todas as respostas de recursos um campo `_links`. Esse campo contém as ações que o cliente pode realizar a seguir. Por exemplo, se um livro está `disponivel`, a API retorna um link para "emprestar"; se não está, ela pode retornar um link para "devolver. Isso permite que o cliente navegue pela API de forma mais inteligente.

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

## Documentação da API

Aqui estão os detalhes dos endpoints que implementei para o recurso de **Livros**, conforme solicitado.

### Recurso: `/livros`

#### `GET /livros`
* **Descrição**: Lista todos os livros cadastrados.
* **Parâmetros de Query**:
    * `?disponivel=true`: Filtra para mostrar apenas livros disponíveis.
    *`?sort=titulo&order=asc`: Permite a ordenação dos resultados.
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
* **Descrição**: Adiciona um novo livro ao acervo.
* **Corpo da Requisição**: É necessário enviar um JSON com os dados do livro.
    
    *Exemplo de Requisição:*
    ```json
    {
      "titulo": "O Hobbit",
      "isbn": "978-8595084742"
    }
    ```
***Resposta de Sucesso (201 Created)**: Retorna o objeto do livro que foi criado.

#### `GET /livros/{id}`
***Descrição**: Busca um livro específico pelo seu ID.
***Resposta de Erro (404 Not Found)**: Caso o livro com o ID informado não exista, a API retorna um erro formatado em JSON.

    *Exemplo de Resposta de Erro:*
    ```json
    {
        "erro": "Livro não encontrado",
        "codigo": 404,
        "timestamp": "2025-09-01T19:30:00Z",
        "caminho": "/livros/99"
    }
    ```

