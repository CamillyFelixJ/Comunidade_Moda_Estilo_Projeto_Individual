//recebe as aquisições e controla o que deve acontecer

var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu email está indefinido!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {

        usuarioModel.autenticar(email)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);

                    var usuario = resultadoAutenticar[0];

                    if (usuario == undefined) {
                        res.status(403).json({ erro: "EMAIL_NAO_ENCONTRADO" });

                    } else if (usuario.senha != senha) {
                        res.status(403).json({ erro: "SENHA_INCORRETA" });

                    } else {
                        res.json(usuario);
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var cpf = req.body.cpfServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    // Faça as validações dos valores
    if (nome == undefined || nome == "") {
        req.status(400).send("Preencha o seu nome!");
    } else if (cpf == undefined || cpf == "") {
        req.status(400).send("Preencha o seu cpf!");
    } else if (email == undefined || email == "") {
        req.status(400).send("Preencha o seu e-mail!");
    } else if (senha == undefined || senha == "") {
        req.status(400).send("Preencha o seu senha!");
    } else if (cpf.length != 11) {
        req.status(400).send("CPF deve ter exatamente 11 dígitos numéricos!");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        usuarioModel.cadastrar(nome, cpf, email, senha)
            .then(function (resultado) {
                res.json(resultado);
            }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar o cadastro! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

module.exports = {
    autenticar,
    cadastrar
}