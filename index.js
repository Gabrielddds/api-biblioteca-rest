const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


let livros = [
    { id: 1, titulo: "Clean Architecture", isbn: "978-0134494166", ano_publicacao: 2017, disponivel: true, autor_id: 1 },
    { id: 2, titulo: "O Programador Pragmático", isbn: "978-8573077147", ano_publicacao: 1999, disponivel: false, autor_id: 2 }
];
let nextBookId = 3;


const generateHateoasLinks = (livro) => {
    const links = [
        { rel: "self", href: `/livros/${livro.id}`, method: "GET" },
        { rel: "update", href: `/livros/${livro.id}`, method: "PUT" },
        { rel: "delete", href: `/livros/${livro.id}`, method: "DELETE" }
    ];

    
    if (livro.disponivel) {
        links.push({ rel: "emprestar", href: "/emprestimos", method: "POST" });
    } else {
       
        links.push({ rel: "devolver", href: `/emprestimos/123/devolucao`, method: "PUT" });
    }
    return links;
};


app.get('/livros', (req, res) => {
    let livrosFiltrados = [...livros];
    const { disponivel, sort, order } = req.query;

    if (disponivel) { 
        livrosFiltrados = livrosFiltrados.filter(l => l.disponivel.toString() === disponivel);
    }

    if (sort) { 
        livrosFiltrados.sort((a, b) => {
            if (a[sort] < b[sort]) return order === 'asc' ? -1 : 1;
            if (a[sort] > b[sort]) return order === 'asc' ? 1 : -1;
            return 0;
        });
    }
    
    const livrosComLinks = livrosFiltrados.map(livro => ({...livro, _links: generateHateoasLinks(livro)}));
    res.status(200).json(livrosComLinks);
});


app.get('/livros/:id', (req, res) => {
    const livro = livros.find(l => l.id === parseInt(req.params.id));
    if (!livro) {

        return res.status(404).json({
            erro: "Livro não encontrado",
            codigo: 404,
            timestamp: new Date().toISOString(),
            caminho: `/livros/${req.params.id}`
        });
    }
    res.status(200).json({ ...livro, _links: generateHateoasLinks(livro) });
});


app.post('/livros', (req, res) => {
    const { titulo, isbn } = req.body;

    if (!titulo || !isbn) {
        return res.status(400).json({ erro: "Título e ISBN são obrigatórios." });
    }
    const novoLivro = { id: nextBookId++, ...req.body, disponivel: true };
    livros.push(novoLivro);
    res.status(201).json({ ...novoLivro, _links: generateHateoasLinks(novoLivro) });
});


app.put('/livros/:id', (req, res) => {
    const { id } = req.params;
    const index = livros.findIndex(l => l.id === parseInt(id));
    if (index === -1) {
        return res.status(404).json({ erro: "Livro não encontrado" });
    }
    livros[index] = { ...livros[index], ...req.body };
    res.status(200).json({ ...livros[index], _links: generateHateoasLinks(livros[index]) });
});


app.delete('/livros/:id', (req, res) => {
    const index = livros.findIndex(l => l.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ erro: "Livro não encontrado" });
    }
    livros.splice(index, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});