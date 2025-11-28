document.addEventListener('DOMContentLoaded', () => {
    // Variáveis de elementos
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');
    // const contactForm = document.getElementById('contact-form'); // Removido
    // const formStatus = document.getElementById('form-status'); // Removido

    // --- 1. Menu Hamburguer (Mobile) ---
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            // Abre/fecha o menu mobile
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // Fecha o menu ao clicar em um link
                nav.classList.remove('active');
            });
        });
    }

    /* A lógica de formulário (contactForm) foi removida,
     * pois a seção Contato agora foca em botões de ação (WhatsApp).
     */
});