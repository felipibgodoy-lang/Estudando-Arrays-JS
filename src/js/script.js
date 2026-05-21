// ################# objetos

const produto = {
    // chave: valor, -> característica: valor;
    nome: 'Mouse Gamer',
    preco: 89.90,
    categoria: 'Informática'
}

console.log(produto.nome);

const nome = [1, 8.6, 'texto', true, [], {}]

const nomes = ['Ana', 80, false, [1, 2]]

console.log(nomes[2])

const produtos = [
    {
        nome: 'Teclado Mecânico',
        preco: 199.90,
        categoria: 'Informática '
    },
    {
        nome: 'Armário',
        preco: 99.90,
        categoria: 'Móveis '
    },
    {       
        nome: 'Mouse',
        preco: 199.90,
        categoria: 'Informática'
    },
    {       
        nome: 'PC GAMER',
        preco: 10000.90,
        categoria: 'Informática'
    },

     {       
        nome: 'Monitor',
        preco: 10000.90,
        categoria: 'Informática'
    }

]

produtos.forEach((produto) => {
    console.log(produto.nome)
});

produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`)
});

// ################## DOM -> Document Object Model

// const listaProdutos = document.createElement('div');
// const listaProdutos = document.addEventListener('click', () => {});
const listaProdutos = document.getElementById('lista-produtos');
// const listaProdutos = document.getElementsByClassName('classe');
// const listaProdutos = document.querySelector('p #lista-produtos .classe');
// const listaProdutos = document.getElementsByTagName('div');

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
        <div class='card'>
            <h2>${produto.nome}</h2>
            <p><strong>Preço:</strong> R$ ${produto.preco.toFixed(2)}</p>
            <p><strong>Categoria:</strong> ${produto.categoria}</p>
        </div>
    `;
});