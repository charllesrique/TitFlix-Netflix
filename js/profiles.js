/**
 * profiles.js — Lógica da tela de seleção de perfis
 * Titflix · Glassmorphism Streaming UI
 */

/**
 * Seleciona um perfil e navega para a home.
 * Salva os dados do usuário no sessionStorage antes de redirecionar.
 *
 * @param {Event}  event - Evento de clique (para prevenir navegação padrão)
 * @param {string} name  - Nome do perfil selecionado
 * @param {string} img   - Caminho da imagem do perfil
 * @param {string} color - Cor temática do perfil (usada na home)
 */
function selectProfile(event, name, img, color) {
  // Impede o comportamento padrão do <a href="index.html">
  // para controlarmos a navegação manualmente com animação
  event.preventDefault();

  // Persiste os dados do usuário na sessão atual do navegador.
  // sessionStorage é apagado ao fechar a aba/janela (mais seguro que localStorage).
  sessionStorage.setItem('titflix_user', JSON.stringify({ name, img, color }));

  // Adiciona a classe de saída para disparar a animação CSS de fade-out
  const page = document.getElementById('page');
  page.classList.add('exit');

  // Aguarda o fim da animação CSS (450ms) antes de redirecionar
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 450);
}
