// Array de objetos contendo os dados dos projetos
const meusProjetos = [
    {
        titulo: "Página de Captura",
        descricao: "Uma landing page otimizada para conversão usando HTML e CSS.",
        link: "#"
    },
    {
        titulo: "Calculadora JS",
        descricao: "Projeto interativo para praticar lógica de programação com JavaScript.",
        link: "#"
    },
    {
        titulo: "Sistema de Agendamento",
        descricao: "Interface dinâmica para gerenciamento de horários e clientes.",
        link: "#"
    }
];

// Função para renderizar os projetos no HTML
function carregarProjetos() {
    const container = document.getElementById('lista-projetos');
    
    meusProjetos.forEach(projeto => {
        // Criar o elemento do card
        const card = document.createElement('div');
        card.classList.add('card');

        // Definir o conteúdo interno do card
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="${projeto.link}" target="_blank" style="color: #3498db; text-decoration: none; font-weight: bold; display: block; margin-top: 10px;">Ver mais →</a>
        `;

        // Adicionar o card ao container principal
        container.appendChild(card);
    });
}

// Executar a função ao carregar a página
window.onload = carregarProjetos;