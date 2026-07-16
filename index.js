const express = require('express');
const app = express();
app.use(express.json()); // Permite que a API entenda dados em formato JSON

const projetos = require('./data/projetos');
let usuarios = require('./data/usuarios');

// --- ROTAS DE PROJETOS ---
app.get('/projetos', (req, res) => {
    res.json(projetos);
});

// --- CRUD DE USUÁRIOS ---

// 1. CREATE (Criar)
app.post('/usuarios', (req, res) => {
    const novoUsuario = req.body;
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

// 2. READ (Ler todos)
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// 3. UPDATE (Atualizar)
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const index = usuarios.findIndex(u => u.id == id);
    
    if (index !== -1) {
        usuarios[index] = { ...usuarios[index], ...req.body };
        res.json(usuarios[index]);
    } else {
        res.status(404).json({ message: "Usuário não encontrado" });
    }
});

// 4. DELETE (Deletar)
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const index = usuarios.findIndex(u => u.id == id);
    
    if (index !== -1) {
        usuarios.splice(index, 1);
        res.status(204).send(); // Status 204: Sucesso, sem conteúdo
    } else {
        res.status(404).json({ message: "Usuário não encontrado" });
    }
});

// Inicializar Servidor
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/projetos');
});