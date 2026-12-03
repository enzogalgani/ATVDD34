const containerPai = document.getElementById('content');
const produtos = [
    {
        nome: 'Gear 5 Luffy',
        descricao: 'Estátua detalhada do Capitão dos Chapéus de Palha em sua forma despertada do Deus do Sol Nika',
        preco: 'R$ 299,90',
        imagem: 'assets.img/Gear 5 luffy.jpg',
        link: './login/login.html'
    },
    {
        nome: 'Chapéu de Palha',
        descricao: 'Chapéu de Palha oficial do Luffy',
        preco: 'R$ 80,90',
        imagem: 'assets.img/Chapéu de palha.jpg',
        link: './login/login.html'
    }

];

produtos.forEach((produto) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="widget product-widget">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="widget-footer">
                <div>
                    <h4>${produto.nome}</h4>
                    <p>${produto.descricao}</p>
                    <span class="price">${produto.preco}</span>
                </div>
                <a href="${produto.link}" class="button-small">▶</a>
            </div>
        </div>`);
});