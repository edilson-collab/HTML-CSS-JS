import db from './db.js';

db.all(
    'SELECT id, nome, preco, categoria FROM lanches ORDER BY categoria, nome',
    (err, produtos) => {
        if (err) {
            console.error('Erro:', err.message);
        } else {
            console.table(produtos);
            console.log('Total de produtos:', produtos.length);
        }

        db.close();
    }
);
