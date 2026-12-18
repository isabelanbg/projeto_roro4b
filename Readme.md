TOKYO – Restaurante Japonês

Turma: 1M 2°Ano

Integrantes: 
- Allan de Oliveira Silva
- Isabela Nóbrega Rocha
- Ércules Orlando Moreira Sales
- Jefte Vitor Dantas Silva 

1. Sobre o projeto

O TOKYO é uma interface de um restaurante japonês, desenvolvida com o objetivo de apresentar os pratos disponíveis, permitir que os usuários consultem o cardápio e tenham acesso a outras informações do restaurante.

A página possui um visual organizado, com opções de interação que facilitam a navegação e a utilização do site.

2. Objetivo da interface

O principal objetivo do projeto é criar uma página para um restaurante japonês, na qual os usuários possam conhecer os pratos, visualizar seus preços e ingredientes, realizar pesquisas no cardápio, consultar avaliações e preencher um formulário de pedido.

3. Tecnologias utilizadas

Foram utilizadas três tecnologias principais no desenvolvimento:

- HTML: responsável pela estrutura da página, organização dos conteúdos, botões, formulários e demais elementos.
- CSS: utilizado para a aparência do site, incluindo cores, organização dos elementos, tamanhos, efeitos e adaptação para diferentes telas.
- JavaScript: responsável pelas interações da página, como a exibição do cardápio, a pesquisa de pratos e a mudança de tema.

4. Funcionalidades do projeto

O site apresenta as seguintes funcionalidades:

- Exibição do cardápio: permite mostrar e esconder a lista de pratos disponíveis.
- Pesquisa de pratos: permite pesquisar pratos pelo nome. Caso não exista um resultado, a página informa que o prato não foi encontrado.
- Mudança de tema: permite alternar entre o tema escuro e o tema claro.
- Avaliações: apresenta comentários e avaliações de clientes sobre os pratos.
- Formulário de pedido: possui campos para preenchimento de nome, e-mail, data, horário e escolha de mesas.


5. Funcionamento do JavaScript
   
O JavaScript é utilizado para controlar as principais interações da página.

Array de objetos

Os pratos são armazenados em um array chamado "pratos". Cada objeto representa um prato do cardápio e possui informações como:

- Nome;
- Preço;
- Categoria;
- Ingredientes;
- Imagem.

Esses dados são utilizados para criar os cards automaticamente na página, evitando a necessidade de escrever cada prato diretamente no HTML.

Criação do cardápio

A função "criar_cardapio()" percorre o array de pratos e cria os elementos que serão exibidos na página, como título, imagem, preço, ingredientes e categoria.

Exibição do cardápio

A função "exibir_cardapio()" controla a exibição dos pratos. Quando o usuário clica no botão, o JavaScript mostra ou esconde o cardápio e também altera o texto do botão.

Pesquisa de pratos

A função "pesquisar()" recebe o texto digitado pelo usuário e verifica quais pratos correspondem à pesquisa.

A busca não diferencia letras maiúsculas de minúsculas. Quando nenhum prato é encontrado, aparece a mensagem "Prato não encontrado!".

Mudança de tema

O JavaScript também permite alternar entre o tema escuro e o claro por meio de um evento de clique, utilizando a alteração de classes no HTML.



6. Responsividade e acessibilidade
   
O CSS possui adaptações para telas menores, como tablets e celulares, utilizando "@media queries".

Também foram adicionados recursos de foco visível em botões, links e campos de entrada, facilitando a navegação pelo teclado.


7. Estrutura dos arquivos
   
O projeto está organizado em três arquivos principais:

- "index.html": contém a estrutura e os elementos da página.
- "style.css": contém os estilos e as adaptações visuais.
- "script.js": contém as funções e interações desenvolvidas em JavaScript.


8. Contribuições individuais

Data 11/12 – Integrante: Jefte

O que foi feito:

- Adição dos arquivos, incluindo resgate da página e componentes utilizados no projeto anterior.

Data 11/12 – Integrante: Isabela

O que foi feito:

- Adição de tema branco com JavaScript.

Data 14/12 – Integrante: Ércules

O que foi feito:

- Implementação de foco visível em botões;
- Layout adaptado à tela menores (conteúdo de IA: a Inteligência Artificial foi consultada para auxiliar em dúvidas relacionadas a forma correta de se utilizar as @media queries).

Data 14/12 – Integrante: Isabela

O que foi feito:

- Inicialização do array;
- Criação dos registro dos pratos (conteúdo de IA: a IA foi utilizada para compreender o que é um array e como fazer um.)

Data 15/12 – Integrante: Isabela

O que foi feito:

- Finalização do array;
- Organização da área de avaliação e também a organização do código novamente, pois houve conflito no repositorio.

Data 15/12 – Integrante: Jefte

O que foi feito:

- Correção de alguns aspectos no HTML e CSS, como formulário de pesquisa e navbar;
- Adição da opção de exibir conteúdo do cardápio (conteúdo de IA: a IA foi utilizada para decobrir um erro, compreender como consertar e aprender como usar o if);
- Adição da pesquisa de pratos com javascript (conteúdo de IA: a IA serviu como auxilio para esclarecer como desenvolver uma pesquisa com javascript);
- Reorganização do código por funções.

  Data 17/12 – Integrante: Allan
  
O que foi feito:

- Criação e organização do arquivo README.md do projeto;
- Documentação dos objetivos e das funcionalidades do site(Conteúdo de IA: a IA foi utilizada como auxílio na organização e estruturação da documentação do projeto.);
- Descrição das tecnologias utilizadas (HTML, CSS e JavaScript);
- Explicação do funcionamento das principais funções do JavaScript;
- Organização das informações sobre a estrutura dos arquivos, responsividade e acessibilidade.

  
9. Considerações finais

O desenvolvimento do projeto permitiu colocar em prática os conhecimentos de HTML, CSS e JavaScript. Durante a construção da interface, foram trabalhadas a organização dos elementos, a criação de funcionalidades e a interação com o usuário.
O resultado é uma página de restaurante que reúne informações sobre o cardápio, avaliações e formulário de pedido, além de recursos que tornam a navegação mais simples.
