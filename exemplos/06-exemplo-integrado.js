let produtos = [
    { nome: "Notebook", preco: 3000 },
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 120 }
];

produtos.forEach((produto) => {
    if (produto.preco > 100) {
        console.log(produto.nome + " é caro");
    } else {
        console.log(produto.nome + " é barato");
    }
});

/**
 * Este exemplo integrado combina conceitos de variáveis, estruturas condicionais, laços de repetição e arrays.
 * Temos um array de produtos, onde cada produto é um objeto com propriedades nome e preco.
 * Usamos o forEach para iterar sobre cada produto no array.
 * Dentro do forEach, usamos uma estrutura condicional if-else para verificar se o preço do produto é maior que 100.
 * Dependendo do resultado da condição, exibimos uma mensagem indicando se o produto é caro ou barato.
 */