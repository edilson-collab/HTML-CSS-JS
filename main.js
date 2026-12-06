import express from 'express'

const app = express()

app.use(express.static("public"))
app.use(express.json())

app.get("/lanches", obter_lanches)

// ex: [{nome: XPTO, descricao: "asdf", imagem: "/img/lanche1.png"}, {}]

function obter_lanches(req, res) {
    return res.status(200).json({mensagem: "Todos os lanches"})
}

app.listen(9000, () => console.log("Servidor iniciado na porta 9000"))