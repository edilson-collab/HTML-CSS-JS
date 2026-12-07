
async function carregarImagensHome() {
    try {
        const resposta = await fetch('/api/imagens-home');

        if (!resposta.ok) {
            throw new Error('Erro ao buscar imagens');
        }

        const imagens = await resposta.json();

        // Função para criar imagens
        function criarImagem(endereco, nome, classe = '') {
            const img = document.createElement('img');

            img.src = endereco;
            img.alt = nome;
            img.className = classe;
            img.loading = 'lazy';

            return img;
        }

        // Imagens do hambúrguer
        const ingredientes = imagens.filter(
            img => img.secao === 'hamburguer'
        );

        const ordemIngredientes = [
            'pao-inferior',
            'carne',
            'queijo',
            'alface',
            'tomate',
            'cebola',
            'pao-superior'
        ];

        const hamburguer = document.querySelector('.hamburguer-animado');

        if (hamburguer) {
            hamburguer.replaceChildren();

            ordemIngredientes.forEach(ingrediente => {
                const imagem = ingredientes.find(
                    img => img.nome === ingrediente
                );

                if (!imagem) return;

                hamburguer.appendChild(
                    criarImagem(
                        imagem.endereco,
                        ingrediente,
                        `camada ${ingrediente}`
                    )
                );
            });
        }

        // Miniaturas
        const miniaturas = imagens.filter(
            img => img.secao === 'miniaturas'
        );

        const listaMiniaturas = document.getElementById('lista-miniaturas');

        if (listaMiniaturas) {
            listaMiniaturas.replaceChildren();

            miniaturas.forEach(img => {
                const card = document.createElement('div');
                card.className = 'card';

                card.appendChild(
                    criarImagem(img.endereco, img.nome)
                );

                listaMiniaturas.appendChild(card);
            });
        }

        // Combos
        const combos = imagens.filter(
            img => img.secao === 'combos'
        );

        const listaCombos = document.getElementById('lista-combos');

        if (listaCombos) {
            listaCombos.replaceChildren();

            combos.forEach(img => {
                const card = document.createElement('div');
                card.className = 'combo-card';

                const container = document.createElement('div');
                container.className = 'combo-imagens';

                container.appendChild(
                    criarImagem(img.endereco, img.nome)
                );

                card.appendChild(container);
                listaCombos.appendChild(card);
            });
        }

    } catch (erro) {
        console.error('Erro ao carregar imagens:', erro);
    }
}

carregarImagensHome();
