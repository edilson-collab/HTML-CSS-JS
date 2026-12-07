
async function carregarImagensHome() {
    try {
        const resposta = await fetch('/api/imagens-home');

        if (!resposta.ok) {
            throw new Error('Erro ao buscar imagens');
        }

        const imagens = await resposta.json();

        // Imagens do hambúrguer
        const ingredientes = imagens.filter(img => img.secao === 'hamburguer');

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

        hamburguer.innerHTML = ordemIngredientes.map(ingrediente => {
            const imagem = ingredientes.find(img => img.nome === ingrediente);

            if (!imagem) return '';

            return `
        <img
            src="${imagem.endereco}"
            class="camada ${ingrediente}"
            alt="${ingrediente}" > `;
        }).join('');

        const miniaturas = imagens.filter(img => img.secao === 'miniaturas');

        document.getElementById('lista-miniaturas').innerHTML =
            miniaturas.map(img => `
                <div class="card">
                    <img src="${img.endereco}" alt="${img.nome}">
                </div>
            `).join('');

        // Combos
        const combos = imagens.filter(img => img.secao === 'combos');

        document.getElementById('lista-combos').innerHTML =
            combos.map(img => `
                <div class="combo-card">
                    <div class="combo-imagens">
                        <img src="${img.endereco}" alt="${img.nome}">
                    </div>
                </div>
            `).join('');

    } catch (erro) {
        console.error('Erro ao carregar imagens:', erro);
    }
}

carregarImagensHome();
