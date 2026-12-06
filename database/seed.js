import { dbPromise } from "./db.js"
const db = await dbPromise

function tabela_lanches(){
    db.run(`CREATE TABLE IF EXISTS lanches(
         id INTEGER NOT NULL PRIMARY KEY,
          nome TEXT NOT NULL
          tipo TEXT NOT NULL)`
        )
}

async function popular_tabela() {

    const lanches = [{nome: "Coxinha de frango", tipo: "salgado"}]

    const db = await dbPromise
    await db.run("INSERT INTO lanches (nome, tipo) VALUES (?,?)",[lanches.nome, lanches.tipo])
      
}
