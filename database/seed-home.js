
import db from './db.js';

const imagens = [
    {
        nome: 'hamburguer-principal',
        endereco: 'https://lh3.googleusercontent.com/d/1TF6ClBgijwMJ3EjItOmB2lOahgTQ3FRs',
        secao: 'principal',
        ordem: 1
    },
    {
        nome: 'mini-salgado',
        endereco: 'https://lh3.googleusercontent.com/d/1AyJZ_23gTwXapSlIX4lfaSD-A3WL7zQa',
        secao: 'miniaturas',
        ordem: 1
    },
    {
        nome: 'mini-lanche',
        endereco: 'https://lh3.googleusercontent.com/d/1s2138cOfVXwAd4K0fUOPgnHhB05EMvug',
        secao: 'miniaturas',
        ordem: 2
    },
    {
        nome: 'mini-doce',
        endereco: 'https://lh3.googleusercontent.com/d/13zNlE2WV_wzAHpXFhcj9QgG8FW5nzPVV',
        secao: 'miniaturas',
        ordem: 3
    },
    {
        nome: 'mini-coxinha',
        endereco: 'https://lh3.googleusercontent.com/d/1NWqYJXkaxM6vbcXfjHIui2zOFXfPZtjN',
        secao: 'miniaturas',
        ordem: 4
    },
    {
        nome: 'combo-hamburguer',
        endereco: 'https://lh3.googleusercontent.com/d/1uq3Yh3I1OIfMsSiYMuRRbsxG1OAHJ5Vi',
        secao: 'combos',
        ordem: 1
    },
    {
        nome: 'combo-coxinha',
        endereco: 'https://lh3.googleusercontent.com/d/1GZSCaD-ePE02CyJ8MkmRE47f0W1Mwhae',
        secao: 'combos',
        ordem: 2
    },
    {
        nome: 'combo-hotdog',
        endereco: 'https://lh3.googleusercontent.com/d/1CvWTRD8cbcMTBWrW28KyoNS6zEndVkAx',
        secao: 'combos',
        ordem: 3
    },
    {
        nome: 'combo-bolinha-queijo',
        endereco: 'https://lh3.googleusercontent.com/d/1GvuyTMqzi65armB2nuC-7q5sTwG1vomu',
        secao: 'combos',
        ordem: 4
    },
    {
        nome: 'pao-inferior',
        endereco: 'https://lh3.googleusercontent.com/d/1V37zUbIPt1C0LboAPTXjs2GEnUo8V0tK',
        secao: 'hamburguer',
        ordem: 1
    },
    {
        nome: 'carne',
        endereco: 'https://lh3.googleusercontent.com/d/1znri6fF-LnBpfWalq2w9HsuXboSluSRI',
        secao: 'hamburguer',
        ordem: 2
    },
    {
        nome: 'queijo',
        endereco: 'https://lh3.googleusercontent.com/d/16Wl4mdtBu9Sv9KhUJCJIzWTmPf5b4yBn',
        secao: 'hamburguer',
        ordem: 3
    },
    {
        nome: 'alface',
        endereco: 'https://lh3.googleusercontent.com/d/1rYkUb-PoZhh2EQYIrHJLy0XA9jW__Srz',
        secao: 'hamburguer',
        ordem: 4
    },
    {
        nome: 'tomate',
        endereco: 'https://lh3.googleusercontent.com/d/1vVFLwsxPvGMZUCgKxnmSL0LS0c1cAKRW',
        secao: 'hamburguer',
        ordem: 5
    },
    {
        nome: 'cebola',
        endereco: 'https://lh3.googleusercontent.com/d/11hRJcZF3PAu0hsYf9ZQYQH91iJB-xcnC',
        secao: 'hamburguer',
        ordem: 6
    },
    {
        nome: 'pao-superior',
        endereco: 'https://lh3.googleusercontent.com/d/1kEMmlwf4-qgJ-NE7f9L2934Rf7NRE-an',
        secao: 'hamburguer',
        ordem: 7
    }
];

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS imagens_home (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL UNIQUE,
            endereco TEXT NOT NULL,
            secao TEXT NOT NULL,
            ordem INTEGER NOT NULL
        )
    `, (err) => {
        if (err) {
            console.error('Erro ao criar tabela:', err.message);
            db.close();
            return;
        }

        const sql = `
            INSERT INTO imagens_home (nome, endereco, secao, ordem)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(nome) DO UPDATE SET
                endereco = excluded.endereco,
                secao = excluded.secao,
                ordem = excluded.ordem
        `;

        const stmt = db.prepare(sql);

        imagens.forEach(imagem => {
            stmt.run(
                imagem.nome,
                imagem.endereco,
                imagem.secao,
                imagem.ordem
            );
        });

        stmt.finalize((erro) => {
            if (erro) {
                console.error('Erro ao cadastrar imagens:', erro.message);
            } else {
                console.log('As 9 imagens da página inicial foram cadastradas!');
            }

            db.close();
        });
    });
});
