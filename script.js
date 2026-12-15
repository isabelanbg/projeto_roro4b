// TEMA 

let trilho = document.getElementById('trilho')
let body = document.querySelector('body')


trilho.addEventListener('click', ()=>{
    trilho.classList.toggle('dark') 
    body.classList.toggle('dark') 
})

// ARRAY

const pratos = [
    {
        nome: "Lamen Tradicional",
        preco: 34.00,
        categoria: "Lamen",
        ingredientes : "Caldo à base de shoyu, macarrão oriental, ovo cozido, alga nori, cebolinha, porco fatiado",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/Lamen.jpg"
    },

    {
        nome: "Yakisoba de Carne",
        preco: 32.00,
        categoria: "Yakisoba",
        ingredientes: "Macarrão oriental, carne bovina, legumes (brócolis, cenoura, couve-flor), molho shoyu",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/yakisoba%20de%20carne.jpg"
    },

    {
        nome: "Yakisoba de Camarão",
        preco: 38.00,
        categoria: "Yakisoba",
        ingredientes: "Macarrão oriental, camarões salteados, legumes, molho oriental",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/Yakisoba%20%20de%20camar%C3%A3o.jpg"
    },

    {
        nome: "Yakisoba de Frango",
        preco: 30.00,
        categoria: "Yakisoba",
        ingredientes: "Macarrão, frango em cubos, legumes variados, molho agridoce oriental",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/yakisoba%20de%20frango.jpg"
    },

    {
        nome: "Udon de Camarão",
        preco: 36.00,
        categoria: "Udon",
        ingredientes: " Macarrão udon, caldo leve à base de peixe, camarão grelhado, cebolinha",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/Udon.jpg"
    },

    {
        nome: "Lamen Picante",
        preco: 36.00,
        categoria: "Lamen",
        ingredientes: "Caldo apimentado, macarrão japonês, carne de porco, ovo, alga, moyashi",
        imagem: "https://uploads.onecompiler.io/43r3uryza/43r3v5y8w/Karai%20Lamen.jpg"
    },
];

// CARDAPIO
const cardapio = document.getElementById('cardapio');

function criar_cardapio(){
    pratos.forEach(function(prato){

    const card = document.createElement('div')
    card.classList.add('card')
    
    card.hidden = true

    const titulo = document.createElement('h2')
    titulo.classList.add('card__titulo')
    titulo.textContent = prato.nome

    card.appendChild(titulo)

    const imagem = document.createElement('img')
    imagem.src = prato.imagem

    card.appendChild(imagem)
    
    const preco = document.createElement('p')
    preco.classList.add('card__preco')
    preco.textContent = `R$ ${prato.preco.toFixed(2)}`

    card.appendChild(preco)

    const ingredientes = document.createElement('p')
    ingredientes.classList.add('card__texto')
    ingredientes.textContent = prato.ingredientes

    card.appendChild(ingredientes)

    const categoria = document.createElement('span')
    categoria.classList.add('badge')
    categoria.textContent = prato.categoria

    if (prato.categoria == "Lamen"){
        categoria.classList.add('badge--lamen')
    }

    else if(prato.categoria == 'Udon'){
        categoria.classList.add('badge--udon')
    }

    else if(prato.categoria == "Yakisoba"){
        categoria.classList.add("badge--yakisoba")
    }

    card.appendChild(categoria)

    cardapio.appendChild(card)
});
}

criar_cardapio();

// EXIBIR CARDAPIO
const catalogo_titulo = document.getElementById('catalogo__titulo');
const btn_catalogo = document.getElementById('catalogo__btn');
const card = document.querySelectorAll('.card');
const pesquisa = document.getElementById('pesquisa');

let catalogoAberto = false;

function exibir_cardapio(){
    catalogoAberto = !catalogoAberto;

    catalogo_titulo.hidden = !catalogoAberto;
    pesquisa.hidden = !catalogoAberto;

    card.forEach(function(card){
        card.hidden = !catalogoAberto;
    });

    if (catalogoAberto) {
        btn_catalogo.textContent = 'ESCONDER CARDÁPIO DE MASSAS';
        btn_catalogo.classList.add('catalogo__btn--esconder');
    }else {
        btn_catalogo.textContent = 'EXIBIR CARDÁPIO DE MASSAS';
        btn_catalogo.classList.remove('catalogo__btn--esconder');
    }
}

btn_catalogo.addEventListener('click', exibir_cardapio);

// PESQUISA
const form_pesquisa = document.getElementById('form--pesquisa');
const input_pesquisa = document.getElementById('form__input--pesquisa');

function pesquisar(event, input_pesquisa) {
    event.preventDefault();
    
    const pesquisa = input_pesquisa.value.toLowerCase().trim();
    const resultado = pratos.filter(function(prato){
        return prato.nome.toLowerCase().includes(pesquisa);
    });

    card.forEach(function(elemento, index){
        elemento.hidden = !resultado.includes(pratos[index]);
    });

    if (resultado.length === 0) {
    input_pesquisa.placeholder = 'Prato não encontrado!';
    input_pesquisa.value = '';
    input_pesquisa.classList.add('erro');
    } else if(input_pesquisa.value === '') {
        input_pesquisa.placeholder = 'Digite um prato para pesquisar!';
        input_pesquisa.classList.add('erro');
    } else {
        input_pesquisa.placeholder = 'Pesquisar prato';
        input_pesquisa.classList.remove('erro');
    }
}

form_pesquisa.addEventListener('submit', function(event){
    pesquisar(event, input_pesquisa);
});