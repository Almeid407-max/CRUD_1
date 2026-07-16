const express = require('express');
const router = express.Router();

let usuarios = [{ id: 1, nome: "João", email: "joao@email.com" }];

router.get('/', (req, res) => res.json(usuarios));

router.post('/', (req, res) => {
    usuarios.push(req.body);
    res.status(201).json(req.body);
});

router.put('/:id', (req, res) => {
    const user = usuarios.find(u => u.id == req.params.id);
    if (user) {
        user.nome = req.body.nome;
        res.json(user);
    } else res.status(404).send("Usuário não encontrado");
});

router.delete('/:id', (req, res) => {
    usuarios = usuarios.filter(u => u.id != req.params.id);
    res.status(200).send("Usuário deletado");
});

module.exports = router;