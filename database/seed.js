
const db = require('./db');

const produtos = [
    // SALGADOS
    {
        nome: 'Coxinha de Frango',
        descricao: 'Massa douradinha e crocante por fora, com recheio cremoso de frango bem temperado.',
        preco: 6.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1vrIqLm5fVN4DO6K67JSzwLPCUEcX8XvT'
    },
    {
        nome: 'Pastel de Carne',
        descricao: 'Pastel crocante recheado com carne bem temperada.',
        preco: 7.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1bDvZMyGvZRPLRE7DTZLcpPJEB-Hme2BD'
    },
    {
        nome: 'Pastel de Queijo',
        descricao: 'Massa crocante recheada com queijo derretido e cremoso.',
        preco: 7.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1lTQ8fV63W4mtbFAwn935wHJ3hcsCKdHA'
    },
    {
        nome: 'Pastel de Frango',
        descricao: 'Massa crocante recheada com frango bem temperado.',
        preco: 7.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1ANiO0NsnUuREeB_maA9-q0FPRi942Rcv'
    },
    {
        nome: 'Hambúrguer da Casa',
        descricao: 'Pão macio, hambúrguer artesanal, queijo, presunto, alface, tomate, calabresa, bacon, cebola, milho, ervilha e molho especial.',
        preco: 18.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/13jKscvJScJJ6b_d1UNsus-fFeOZtIzsF'
    },
    {
        nome: 'Bolinha de Queijo',
        descricao: 'Massa douradinha e crocante por fora, com queijo derretido por dentro.',
        preco: 5.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1M2p1z5uh1XFfAMIL9_JLmGTUnQwhZO_f'
    },
    {
        nome: 'Empada de Frango',
        descricao: 'Massa delicada e douradinha com recheio cremoso de frango.',
        preco: 7.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1YKtz8AzdVQHFtZJ5RoWJJDsqyPO7nxhB'
    },
    {
        nome: 'Hot Dog da Casa',
        descricao: 'Pão macio, salsicha, molho de tomate, milho, ervilha, queijo, batata palha, carne de costela e molho especial.',
        preco: 15.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1klgb3O-2JVbWCbXDdPXDtwZCzIO3nOzP'
    },
    {
        nome: 'Quibe de Carne',
        descricao: 'Douradinho por fora e macio por dentro, preparado com carne bem temperada.',
        preco: 6.00,
        categoria: 'Salgados',
        imagem: 'https://lh3.googleusercontent.com/d/1OtLB3MEIiJHIXNY_CQJ6innO3tB15YGy'
    },

    // DOCES
    {
        nome: 'Bolo de Cenoura',
        descricao: 'Bolo fofinho de cenoura com cobertura e recheio de chocolate.',
        preco: 7.00,
        categoria: 'Doces',
        imagem: 'https://lh3.googleusercontent.com/d/1bvJ7yarZm8YZ1qjqroF41bK6xkuyQXgL'
    },
    {
        nome: 'Bolo de Chocolate',
        descricao: 'Bolo macio com recheio e cobertura de chocolate.',
        preco: 8.00,
        categoria: 'Doces',
        imagem: 'https://lh3.googleusercontent.com/d/1LYzK_NEdust0eXo_3KTAe5g0YbVxqBOd'
    },
    {
        nome: 'Bolo de Leite',
        descricao: 'Bolo macio e delicado com sabor de receita caseira.',
        preco: 7.00,
        categoria: 'Doces',
        imagem: 'https://lh3.googleusercontent.com/d/1tFHm_xG4XwuZ8xohcTxLKOR6v7VBGF_Y'
    },
    {
        nome: 'Pudim',
        descricao: 'Pudim cremoso com calda de caramelo.',
        preco: 7.00,
        categoria: 'Doces',
        imagem: 'https://lh3.googleusercontent.com/d/160oSkkNPOPQjT2k6-1xi2x6nhTX5_znT'
    },
    {
        nome: 'Empada de Doce de Leite',
        descricao: 'Massa delicada e douradinha com recheio cremoso de doce de leite.',
        preco: 7.00,
        categoria: 'Doces',
        imagem: 'https://lh3.googleusercontent.com/d/1IlO3LL-p8FfGzXrKvIRRj8K6mISwbdC_'
    },

    // BEBIDAS
    {
        nome: 'Coca-Cola Lata',
        descricao: 'Coca-Cola de 350ml, com e sem açúcar.',
        preco: 6.00,
        categoria: 'Bebidas',
        imagem: 'https://lh3.googleusercontent.com/d/1zcBctYkDv4PkiICBsAHF1YGOuysnJdd1'
    },
    {
        nome: 'Coca-Cola 1 litro',
        descricao: 'Coca-Cola de 1 litro, com e sem açúcar.',
        preco: 10.00,
        categoria: 'Bebidas',
        imagem: 'https://lh3.googleusercontent.com/d/1JKEHI3Qwm46cKY0NPrExECGgEX4yhQYJ'
    },
    {
        nome: 'Guaraná Antarctica 350ml',
        descricao: 'Guaraná Antarctica de 350ml.',
        preco: 5.00,
        categoria: 'Bebidas',
        imagem: 'https://lh3.googleusercontent.com/d/18XFicr2npSIy3nHxcNly5gE31Wk09nas'
    },
    {
        nome: 'Fanta 350ml',
        descricao: 'Fanta Laranja, Uva, Guaraná, Maracujá e Caju.',
        preco: 5.00,
        categoria: 'Bebidas',
        imagem: 'https://lh3.googleusercontent.com/d/1ov4eIvPDEe4TAIhzc-RNT-5qrPK2iFgC'
    },
    {
        nome: 'Água 500ml',
        descricao: 'Água Santa Joana, Crystal ou Schin, com ou sem gás.',
        preco: 3.00,
        categoria: 'Bebidas',
        imagem: 'https://lh3.googleusercontent.com/d/12rkqYJJnvDyOiVhii952orYWTEIyRF26'
    }
];

db.serialize(() => {

db.run(`DELETE FROM lanches WHERE nome IN (
    'X-Burguer',
    'X-Salada',
    'Batata Frita'
)`, (err) => {
    if (err) {
        console.error('Erro ao remover produtos antigos:', err.message);
    } else {
        console.log('Produtos antigos removidos!');
    }
});

    db.run(`
        CREATE TABLE IF NOT EXISTS lanches (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            descricao TEXT,
            preco REAL NOT NULL,
            categoria TEXT,
            imagem TEXT
        )
    `, (err) => {
        if (err) {
            console.error('Erro ao criar tabela:', err.message);
            return;
        }

        const sql = `
            INSERT INTO lanches
            (nome, descricao, preco, categoria, imagem)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(nome) DO UPDATE SET
                descricao = excluded.descricao,
                preco = excluded.preco,
                categoria = excluded.categoria,
                imagem = excluded.imagem
        `;

        // Atualizar ou inserir sem duplicar produtos pelo nome
        db.run(`CREATE UNIQUE INDEX IF NOT EXISTS idx_lanches_nome ON lanches(nome)`, (indexErr) => {
            if (indexErr) {
                console.error('Erro ao preparar índice:', indexErr.message);
                return;
            }

            const stmt = db.prepare(sql);

            produtos.forEach(p => {
                stmt.run(
                    p.nome,
                    p.descricao,
                    p.preco,
                    p.categoria,
                    p.imagem
                );
            });

            stmt.finalize((finalErr) => {
                if (finalErr) {
                    console.error('Erro ao cadastrar produtos:', finalErr.message);
                } else {
                    console.log('Os 19 produtos foram cadastrados/atualizados!');
                }

                db.close();
            });
        });
    });
});
