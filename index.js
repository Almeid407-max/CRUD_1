const express = require('express');
const app = express();

app.use(express.json());

// Importando as rotas
const rotasUsuarios = require('./usuarios');
const rotasProjetos = require('./projetos');

// Definindo os caminhos principais
app.use('/usuarios', rotasUsuarios);
app.use('/projetos', rotasProjetos);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});