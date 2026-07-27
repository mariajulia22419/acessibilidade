document.addEventListener('DOMContentLoaded', () => {
  // 1. Controle do Menu Acessível
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    
    // Alterna o estado do atributo ARIA
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    
    // Mostra/oculta a lista
    navMenu.classList.toggle('hidden');

    // Atualiza o texto do botão para clareza
    menuBtn.textContent = isExpanded ? 'Menu ☰' : 'Fechar Menu ✕';
  });

  // 2. Manipulação do DOM com Live Region (aria-live)
  const notifyBtn = document.getElementById('notify-btn');
  const liveRegion = document.getElementById('live-region');

  notifyBtn.addEventListener('click', () => {
    // Insere o conteúdo dinamicamente no DOM
    liveRegion.textContent = 'Ação realizada com sucesso! A informação foi informada ao leitor de tela.';
    
    // Limpa a mensagem após 5 segundos para reutilização
    setTimeout(() => {
      liveRegion.textContent = '';
    }, 5000);
  });
});
