
const elementoSaudacao = document.querySelector('#mensagem-saudacao');


const gerarSaudacao = () => {
    if (elementoSaudacao) {
        const agora = new Date();
        const hora = agora.getHours();
        let texto = "Bem-vindo à TechZone!";

        if (hora < 12) texto = "Bom dia! Confira nossas ofertas matinais na TechZone.";
        else if (hora < 18) texto = "Boa tarde! Tecnologia de ponta você vê na TechZone.";
        else texto = "Boa noite! Aproveite as promoções noturnas da TechZone.";

        elementoSaudacao.textContent = texto;
    }
};


document.addEventListener('DOMContentLoaded', gerarSaudacao);



const dadosProdutos = {
    prod1: { nome: "Notebook Acer Nitro", desc: "Intel Core i5, 8GB RAM, SSD 512GB, RTX 3050." },
    prod2: { nome: "iPhone 13", desc: "128GB, Tela Super Retina XDR, Câmera Dupla." },
    prod3: { nome: "Roteador TP-Link", desc: "Wi-Fi 6, Dual Band, 4 Antenas de alto ganho." }
    
};
function mostrarDetalhes(idProduto) {
    const displayInfo = document.getElementById('detalhes-produto-display');
    const produto = dadosProdutos[idProduto];

    if (displayInfo && produto) {
        displayInfo.innerHTML = `
            <div class="alert alert-info mt-3">
                <h4>${produto.nome}</h4>
                <p>${produto.desc}</p>
            </div>
        `;
    }
}

const botoesDetalhes = document.querySelectorAll('.btn-detalhes');
botoesDetalhes.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        mostrarDetalhes(id);
    });
});

const formContato = document.getElementById('formContato');

if (formContato) {
    formContato.addEventListener('submit', (event) => {
        event.preventDefault();

        
        const nome = document.getElementById('nome').value;
        const interesse = document.getElementById('tipoTec').value;
        const msgRetorno = document.getElementById('mensagemRetorno');

        msgRetorno.classList.remove('d-none', 'alert-danger');
        msgRetorno.classList.add('alert-success');
        msgRetorno.textContent = `Obrigado, ${nome}! Recebemos seu interesse em ${interesse} e entraremos em contato em breve.`;

        
        formContato.reset();
    });
}