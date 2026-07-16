const express = require('express');
const router = express.Router();

let projetos = [{ id: 1, titulo: "Projeto A", descricao: "Descrição A" }];

router.get('/', (req, res) => res.json(projetos));

router.post('/', (req, res) => {
    projetos.push(req.body);
    res.status(201).json(req.body);
});

router.put('/:id', (req, res) => {
    const proj = projetos.find(p => p.id == req.params.id);
    if (proj) {
        proj.titulo = req.body.titulo;
        res.json(proj);
    } else res.status(404).send("Projeto não encontrado");
});

router.delete('/:id', (req, res) => {
    projetos = projetos.filter(p => p.id != req.params.id);
    res.status(200).send("Projeto deletado");
});

module.exports = router;