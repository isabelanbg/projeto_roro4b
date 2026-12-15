
let trilho = document.getElementById('trilho')
let body = document.querySelector('body')


trilho.addEventListener('click', ()=>{
    trilho.classList.toggle('dark') 
    body.classList.toggle('dark') 
})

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

const cardapio = document.getElementById('cardapio');

pratos.forEach(function(prato){

    const card = document.createElement('div')
    card.classList.add('card')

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