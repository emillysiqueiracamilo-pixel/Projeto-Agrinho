// Aguarda o carregamento completo do documento HTML
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona todos os elementos que possuem a classe de animação
    const elementosAnimar = document.querySelectorAll('.card-animar');

    // Função que verifica a posição do elemento na tela para disparar a animação
    const checarVisibilidade = () => {
        const gatilhoTela = window.innerHeight * 0.85; // Dispara quando o item atinge 85% da tela

        elementosAnimar.forEach(elemento => {
            const topoElemento = elemento.getBoundingClientRect().top;

            if (topoElemento < gatilhoTela) {
                elemento.classList.add('visivel'); // Torna o cartão visível com transição suave
            }
        });
    };

    // Executa a função imediatamente ao carregar para o caso de já estar na posição
    checarVisibilidade();

    // Executa a função toda vez que o usuário realizar uma rolagem (scroll)
    window.addEventListener('scroll', checarVisibilidade);
});
