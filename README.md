🏠 1️⃣ Página HOME – index.html
Objetivo: Apresentar a marca e destacar tecnologias principais.

Elementos obrigatórios:

Estrutura semântica HTML5:

Uso de <header>, <nav>, <main>, <section>, <footer> de forma correta.

Navbar com Bootstrap:

Menu com links para: Home, Produtos, Contato.

Navbar responsiva (colapso em menu “hambúrguer” no mobile).

Seção de destaque (hero):

Um banner com título chamativo (ex.: “Tecnologia para conectar o seu mundo”)

Texto curto de apresentação da loja/marca.

Botão com classe Bootstrap (ex.: btn btn-primary) levando para produtos.html.

Seção de produtos em destaque:

Use cards do Bootstrap (.card) para destacar pelo menos 3 produtos de categorias diferentes (ex.: 1 celular, 1 notebook, 1 equipamento de rede).

Cada card com: imagem, nome do produto, breve descrição e um botão “Ver detalhes”.

Rodapé semântico (<footer>):

Nome da loja, ano e um pequeno texto de direitos autorais.

Link para a página de contato.

🛒 2️⃣ Página PRODUTOS – produtos.html
Objetivo: Listar e organizar o catálogo de tecnologias.

Elementos obrigatórios:

Navbar reaproveitada (mesmo padrão da HOME, com Bootstrap).

Grid responsiva usando Bootstrap (container, row, col-*):

Apresentar mínimo 6 produtos.

Distribuição responsiva (ex.: col-12 col-md-4 ou col-6 col-md-3).

Uso de listas ou tabela:

Adicione uma tabela ou lista para organizar alguma informação, por exemplo:

Comparativo de 3 notebooks (CPU, RAM, SSD, tela).

Lista de categorias ou marcas disponíveis.

Interação com JavaScript:

Para pelo menos 3 produtos, o botão “Ver detalhes” deve:

Disparar um evento JS que:

Exiba mais informações na página (ex.: preencher um <div id="detalhesProduto"> com o nome e descrição do produto clicado) ou

Abra um modal Bootstrap com os detalhes (se quiser ir além).

Importante: Essa interação deve ser feita manipulando o DOM via JavaScript no main.js (usar document.querySelector, addEventListener, etc.).

📬 3️⃣ Página CONTATO – contato.html
Objetivo: Simular um formulário de contato da loja.

Elementos obrigatórios:

Form semântico e acessível (<form>, <label>, etc.):

Campos mínimos:

Nome completo (text)

E-mail (type="email")

Telefone (type="tel")

Tipo de tecnologia de interesse (select → celulares, redes, notebooks, acessórios, etc.)

Canal preferencial de contato (radio → e-mail, WhatsApp, telefone)

Mensagem (textarea)

Checkbox de consentimento (ex.: “Autorizo o contato conforme a política de privacidade”).

Validação HTML5:

Utilize required, type="email", minlength/maxlength quando necessário.

Estilização com Bootstrap:

Use classes como form-group (ou equivalentes), form-control, btn, row, col-*.

Comportamento com JavaScript (no main.js):

Ao clicar no botão Enviar:

Use event.preventDefault() para impedir o envio real.

Ler os valores dos campos (ex.: nome, tipo de tecnologia).

Exibir uma mensagem na própria página, por exemplo em um <div id="mensagemRetorno">:

“Obrigado, [Nome]! Recebemos sua mensagem sobre [categoria escolhida] e entraremos em contato em breve.”

Limpar o formulário após exibir a mensagem.

🧠 Requisitos Técnicos de Código
🔹 HTML / Semântica
Usar doctype HTML5 (<!DOCTYPE html>), lang="pt-br" e <meta charset="UTF-8">.

Aplicar corretamente:

<header>, <nav>, <main>, <section>, <article>, <footer>.

Títulos hierárquicos (<h1> a <h3>) com lógica (um único <h1> por página quando possível).

Links de navegação internos entre as páginas (<a href="produtos.html"> etc.).

🔹 CSS / Layout
Criar style.css com:

Ajuste de cores, fontes, espaçamentos, bordas.

Uso de pelo menos 1 pseudo-classe (:hover) e 1 pseudo-elemento (::before ou ::after).

Exemplo: efeito hover em botões, destaque visual no card selecionado, etc.

Usar Flexbox em pelo menos uma seção (ex.: alinhar cards, alinhar itens do rodapé).

🔹 Bootstrap
Inclusão via CDN do CSS e JS do Bootstrap.

Uso de:

Grid (container, row, col-*);

Navbar;

Cards ou Buttons;

Classes de formulário (form-control, btn, etc.).

🔹 JavaScript
No arquivo main.js, utilizar:

Notação ponto para acessar propriedades e métodos (ex.: produto.nome, element.classList.add(...)).

Manipulação de DOM:

document.querySelector ou getElementById.

addEventListener para clique no botão “Ver detalhes” e para o envio do formulário.

Alterar textContent ou innerHTML de elementos.

Funções:

Pelo menos 1 função nomeada (ex.: function exibirDetalhesProduto(...) { ... })

Pelo menos 1 arrow function (ex.: const saudacao = () => { ... }).

Saudação dinâmica (opcional, mas recomendado):

Ao carregar a página HOME, exibir no topo (ou no hero) um texto gerado por JS, como:

“Bem-vindo à TechZone! Hoje temos ofertas em notebooks e redes.”

🧪 Requisitos de Entrega
📸 1. Prints obrigatórios de cada página do front-end
O grupo deverá enviar prints legíveis de:

Página Home (index.html)

Página Produtos (produtos.html)

Listagem completa

Interação “Ver detalhes” funcionando

Página Contato (contato.html)

Formulário preenchido

Mensagem dinâmica após submit (JS)
