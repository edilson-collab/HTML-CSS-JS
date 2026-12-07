
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './database/db.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.get('/api/lanches', (req, res) => {
    db.all('SELECT * FROM lanches ORDER BY categoria, nome', [], (err, produtos) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ erro: 'Erro ao consultar produtos' });
        }

        res.json(produtos);
    });
});

app.get('/api/lanches/:categoria', (req, res) => {
    db.all(
        'SELECT * FROM lanches WHERE categoria = ? ORDER BY nome',
        [req.params.categoria],
        (err, produtos) => {
            if (err) {
                return res.status(500).json({ erro: 'Erro ao consultar categoria' });
            }

            res.json(produtos);
        }
    );
});


app.get('/api/imagens-home', (req, res) => {
    db.all(
        'SELECT * FROM imagens_home ORDER BY secao, ordem',
        [],
        (err, imagens) => {
            if (err) {
                console.error(err.message);
                return res.status(500).json({
                    erro: 'Erro ao consultar imagens da página inicial'
                });
            }

            res.json(imagens);
        }
    );
});


app.listen(9000, () => {
    console.log('Servidor executando na porta 9000...');
});
