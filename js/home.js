/**
 * home.js — Lógica da tela principal (home)
 * Titflix · Glassmorphism Streaming UI
 */

/* ============================================================
   AUTENTICAÇÃO — Guarda de sessão
   ============================================================ */

// Recupera o usuário salvo na sessão.
// JSON.parse converte a string de volta em objeto; 'null' como fallback evita erro.
const user = JSON.parse(sessionStorage.getItem('titflix_user') || 'null');

// Se não há usuário logado, redireciona para a seleção de perfis
if (!user) {
  window.location.replace('profiles.html');
}

/* ============================================================
   INICIALIZAÇÃO DO PERFIL NA NAVBAR
   ============================================================ */

// Preenche a imagem e o nome do usuário na barra de navegação
document.getElementById('navAvatar').src         = user.img;   // caminho da foto
document.getElementById('navAvatar').alt         = user.name;  // texto alternativo (acessibilidade)
document.getElementById('navUsername').textContent = user.name; // nome exibido

// Preenche os mesmos dados no cabeçalho do dropdown do perfil
document.getElementById('dropAvatar').src        = user.img;
document.getElementById('dropUsername').textContent = user.name;

/* ============================================================
   NAVBAR — Comportamento ao rolar a página
   ============================================================ */

// Adiciona/remove a classe 'scrolled' para alterar a opacidade da navbar
window.addEventListener('scroll', () => {
  // classList.toggle adiciona se true, remove se false
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ============================================================
   DROPDOWN DO PERFIL
   ============================================================ */

const navProfile = document.getElementById('navProfile');

// Abre/fecha o dropdown ao clicar no perfil da navbar
navProfile.addEventListener('click', (event) => {
  // stopPropagation evita que o clique "vaze" para o document e feche imediatamente
  event.stopPropagation();
  navProfile.classList.toggle('open'); // alterna a visibilidade do dropdown
});

// Fecha o dropdown ao clicar em qualquer outro lugar da página
document.addEventListener('click', () => {
  navProfile.classList.remove('open');
});

/* ============================================================
   NAVEGAÇÃO — Funções de transição de tela
   ============================================================ */

/**
 * Volta para a tela de seleção de perfis.
 * Remove os dados do usuário atual antes de redirecionar.
 */
function goSwitchProfile() {
  // Apaga apenas o dado do usuário (mantém outros dados de sessão)
  sessionStorage.removeItem('titflix_user');
  navigateTo('profiles.html');
}

/**
 * Encerra a sessão completamente e volta para a seleção de perfis.
 */
function goLogout() {
  sessionStorage.clear(); // apaga todos os dados da sessão
  navigateTo('profiles.html');
}

/**
 * Aplica animação de saída e navega para uma URL.
 * @param {string} url - Destino da navegação
 */
function navigateTo(url) {
  // Define o estilo de saída via JavaScript (inline) para evitar FOUC
  document.getElementById('page-wrap').style.cssText =
    'opacity:0; transform:scale(1.03); transition:all 0.4s ease';

  // Aguarda a animação antes de redirecionar
  setTimeout(() => { window.location.href = url; }, 380);
}

/* ============================================================
   MODAL — Dados de cada título
   ============================================================ */

/**
 * Mapa de dados de todos os títulos exibidos no site.
 * Cada chave é um identificador único do título.
 * Os valores são objetos com as propriedades exibidas no modal.
 */
const modalData = {
  hero: {
    emoji: '🦸',
    bg: 'linear-gradient(135deg,#1a1400,#f57f17)',
    title: 'Teen Titans Go!',
    year: '2013',
    rating: '8.2',
    match: '99%',
    genre: 'Comédia · Ação',
    seasons: '8 temporadas',
    cast: 'Scott Menville, Greg Cipes, Tara Strong',
    lang: 'Dublado / Legendado',
    desc: 'Robin e os Jovens Titãs protegem Jump City de vilões bizarros enquanto vivem os dramas do dia a dia no seu quartel-general. Ação, comédia e muita confusão garantida em cada episódio!'
  },
  batman: {
    emoji: '🦇',
    bg: 'linear-gradient(135deg,#1a0a0a,#c62828)',
    title: 'Batman: A Série',
    year: '1992',
    rating: '8.8',
    match: '97%',
    genre: 'Ação · Super-herói',
    seasons: '4 temporadas',
    cast: 'Kevin Conroy, Mark Hamill',
    lang: 'Dublado',
    desc: 'O Cavaleiro das Trevas protege Gotham City de seus maiores inimigos — Coringa, Pinguim, Charada e muitos outros. A série que definiu o Batman para uma geração inteira.'
  },
  flash: {
    emoji: '⚡',
    bg: 'linear-gradient(135deg,#0a0a1a,#1565c0)',
    title: 'The Flash',
    year: '2014',
    rating: '8.1',
    match: '94%',
    genre: 'Aventura · Drama',
    seasons: '9 temporadas',
    cast: 'Grant Gustin, Candice Patton',
    lang: 'Dublado',
    desc: 'Barry Allen adquire super velocidade após ser atingido por um raio durante uma explosão de partículas. Ele usa seus poderes para combater o crime como o velocista escarlate.'
  },
  aquaman: {
    emoji: '🔱',
    bg: 'linear-gradient(135deg,#001a1a,#006064)',
    title: 'Aquaman',
    year: '2018',
    rating: '6.9',
    match: '88%',
    genre: 'Fantasia · Ação',
    seasons: '1 filme',
    cast: 'Jason Momoa, Amber Heard',
    lang: 'Dublado',
    desc: 'Arthur Curry deve se tornar o Aquaman para salvar Atlantis de seu próprio irmão Orm e impedir uma guerra devastadora entre os mundos subaquático e terrestre.'
  },
  jl: {
    emoji: '🌟',
    bg: 'linear-gradient(135deg,#0d0026,#4527a0)',
    title: 'Liga da Justiça',
    year: '2001',
    rating: '8.6',
    match: '91%',
    genre: 'Super-herói · Ação',
    seasons: '5 temporadas',
    cast: 'Kevin Conroy, Susan Eisenberg',
    lang: 'Dublado',
    desc: "Batman, Superman, Mulher-Maravilha, Flash, Lanterna Verde, Gavião Negro e J'onn J'onzz unem forças para defender a Terra contra ameaças que nenhum herói poderia enfrentar sozinho."
  },
  gl: {
    emoji: '💚',
    bg: 'linear-gradient(135deg,#0a1a0a,#2e7d32)',
    title: 'Lanterna Verde',
    year: '2011',
    rating: '5.9',
    match: '85%',
    genre: 'Ficção Científica',
    seasons: '1 filme',
    cast: 'Ryan Reynolds, Blake Lively',
    lang: 'Dublado',
    desc: 'Hal Jordan é escolhido pelo anel mais poderoso do universo para se tornar membro dos Lanternas Verdes, guardiões intergalácticos do espaço.'
  },
  superman: {
    emoji: '🦸',
    bg: 'linear-gradient(135deg,#1a0505,#b71c1c)',
    title: 'Superman Animado',
    year: '1996',
    rating: '8.3',
    match: '93%',
    genre: 'Ação · Clássico',
    seasons: '4 temporadas',
    cast: 'Tim Daly, Dana Delany',
    lang: 'Dublado',
    desc: 'O Homem de Aço defende Metrópolis com seus extraordinários poderes alienígenas. Uma série que captura toda a grandiosidade e humanidade do maior super-herói de todos os tempos.'
  },
  ww: {
    emoji: '⚔️',
    bg: 'linear-gradient(135deg,#1a0d00,#e65100)',
    title: 'Mulher-Maravilha',
    year: '2017',
    rating: '7.4',
    match: '90%',
    genre: 'Ação · Drama',
    seasons: '1 filme',
    cast: 'Gal Gadot, Chris Pine',
    lang: 'Dublado',
    desc: 'Diana, princesa amazona, deixa sua ilha paradisíaca após encontrar um piloto americano e entrar na Primeira Guerra Mundial, descobrindo seus verdadeiros poderes no processo.'
  },
  raven: {
    emoji: '🌑',
    bg: 'linear-gradient(135deg,#1a001a,#6a1b9a)',
    title: 'Ravena: Sombras',
    year: '2020',
    rating: '8.0',
    match: '96%',
    genre: 'Terror · Drama',
    seasons: '2 temporadas',
    cast: 'Tara Strong, Ashley Zukerman',
    lang: 'Dublado',
    desc: 'Os poderes sombrios de Ravena começam a escapar ao seu controle, ameaçando consumir não apenas ela mesma, mas todos ao seu redor.'
  },
  starfire: {
    emoji: '💫',
    bg: 'linear-gradient(135deg,#1a001a,#c2185b)',
    title: 'Estelar: A Princesa',
    year: '2021',
    rating: '7.8',
    match: '92%',
    genre: 'Romance · Aventura',
    seasons: '1 temporada',
    cast: "Hynden Walch, Alan Tudyk",
    lang: 'Dublado',
    desc: "A princesa tamaraniana Koriand'r descobre o amor, a liberdade e seu verdadeiro propósito enquanto explora o planeta Terra pela primeira vez."
  },
  cyborg: {
    emoji: '🤖',
    bg: 'linear-gradient(135deg,#001a1a,#00838f)',
    title: 'Cyborg: Reboot',
    year: '2022',
    rating: '7.5',
    match: '88%',
    genre: 'Tecnologia · Drama',
    seasons: '1 temporada',
    cast: 'Khary Payton, Tobin Bell',
    lang: 'Dublado',
    desc: 'Victor Stone enfrenta a sua maior batalha: a dualidade entre a humanidade que perdeu e a máquina que se tornou após o acidente devastador que mudou sua vida.'
  },
  beast: {
    emoji: '🦎',
    bg: 'linear-gradient(135deg,#0a1a0a,#388e3c)',
    title: 'Beast Boy',
    year: '2019',
    rating: '7.9',
    match: '90%',
    genre: 'Aventura · Comédia',
    seasons: '1 temporada',
    cast: 'Greg Cipes, Dee Bradley Baker',
    lang: 'Dublado',
    desc: 'A origem de Garfield Logan e como ele adquiriu o poder de se transformar em qualquer animal. Uma jornada de autodescoberta cheia de humor e emoção.'
  },
  mystic: {
    emoji: '🔮',
    bg: 'linear-gradient(135deg,#0d001a,#4a148c)',
    title: 'Mystic Order',
    year: '2024',
    rating: '8.4',
    match: '95%',
    genre: 'Fantasia · Mistério',
    seasons: '1 temporada',
    cast: 'Idris Elba, Zendaya',
    lang: 'Dublado',
    desc: 'Uma ordem secreta de magos protege o mundo de forças sobrenaturais que ameaçam rasgar o véu entre as dimensões. Fantasia épica e visualmente deslumbrante.'
  },
  pyro: {
    emoji: '🔥',
    bg: 'linear-gradient(135deg,#1a0500,#bf360c)',
    title: 'Pyro Rising',
    year: '2024',
    rating: '8.1',
    match: '91%',
    genre: 'Ação · Super-herói',
    seasons: '1 temporada',
    cast: "Michael B. Jordan, Lupita Nyong'o",
    lang: 'Dublado',
    desc: 'Um herói com poderes sobre o fogo deve dominar suas chamas internas antes de enfrentar um inimigo que ameaça incinerar o mundo inteiro.'
  },
  cosmos: {
    emoji: '🌌',
    bg: 'linear-gradient(135deg,#050a0a,#263238)',
    title: 'Cosmos Dark',
    year: '2023',
    rating: '8.3',
    match: '89%',
    genre: 'Sci-Fi · Suspense',
    seasons: '2 temporadas',
    cast: "Chris Pratt, Lupita Nyong'o",
    lang: 'Dublado',
    desc: 'Exploradores espaciais descobrem uma anomalia além do espaço conhecido que ameaça consumir toda a galáxia. Uma história épica de sobrevivência e sacrifício.'
  },
  jungle: {
    emoji: '🌿',
    bg: 'linear-gradient(135deg,#001a00,#1b5e20)',
    title: 'Jungle Force',
    year: '2022',
    rating: '7.6',
    match: '83%',
    genre: 'Aventura · Ecologia',
    seasons: '1 temporada',
    cast: 'Chadwick Boseman, Angela Bassett',
    lang: 'Dublado',
    desc: 'Guardiões da floresta amazônica lutam para salvar a natureza de poderosos vilões corporativos que desejam destruir o maior pulmão do mundo.'
  },
  tidal: {
    emoji: '🌊',
    bg: 'linear-gradient(135deg,#001018,#01579b)',
    title: 'Tidal Wave',
    year: '2023',
    rating: '7.8',
    match: '86%',
    genre: 'Ação · Thriller',
    seasons: '1 filme',
    cast: 'Dwayne Johnson, Priyanka Chopra',
    lang: 'Dublado',
    desc: 'Uma ameaça aquática de proporções apocalípticas coloca toda a costa em perigo. Uma corrida contra o tempo para salvar milhões de vidas.'
  },
  shadow: {
    emoji: '🥷',
    bg: 'linear-gradient(135deg,#1a001a,#6a0036)',
    title: 'Shadow Blades',
    year: '2023',
    rating: '8.0',
    match: '87%',
    genre: 'Ninja · Drama',
    seasons: '2 temporadas',
    cast: 'Simu Liu, Michelle Yeoh',
    lang: 'Dublado',
    desc: 'Guerreiros das sombras travam uma guerra épica entre clãs rivais por honra, poder e o controle de um artefato milenar com poder de destruição imensurável.'
  }
};

/* ============================================================
   MODAL — Funções de abertura e fechamento
   ============================================================ */

/**
 * Abre o modal com os dados do título especificado.
 * Preenche dinamicamente todas as seções do modal via DOM.
 *
 * @param {string} key - Chave do título no objeto modalData
 */
function openModal(key) {
  // Usa os dados do key ou cai para o hero como fallback
  const data = modalData[key] || modalData.hero;

  // Preenche o banner do modal (emoji grande + título)
  document.getElementById('modalHero').innerHTML = `
    <span style="position:relative;z-index:1">${data.emoji}</span>
    <div class="modal-hero-fade"></div>
    <div class="modal-hero-bottom">
      <div class="modal-title">${data.title}</div>
    </div>
  `;
  // Define o background temático do banner
  document.getElementById('modalHero').style.background = data.bg;

  // Preenche os botões de ação
  document.getElementById('modalActions').innerHTML = `
    <button class="btn btn-primary" style="padding:10px 22px;font-size:0.85rem">▶ Assistir</button>
    <button class="btn btn-glass"   style="padding:10px 22px;font-size:0.85rem">+ Minha Lista</button>
    <button class="btn btn-glass"   style="padding:10px 14px;font-size:0.85rem">👍</button>
  `;

  // Preenche as badges de metadados
  document.getElementById('modalMeta').innerHTML = `
    <span class="badge badge-green">${data.match} compatível</span>
    <span class="badge badge-star">⭐ ${data.rating}</span>
    <span class="badge badge-glass">${data.year}</span>
    <span class="badge badge-glass">${data.genre}</span>
  `;

  // Preenche a descrição
  document.getElementById('modalDesc').textContent = data.desc;

  // Preenche a sidebar com detalhes técnicos
  document.getElementById('modalDetail').innerHTML = `
    <p><strong>Elenco:</strong> ${data.cast}</p>
    <p><strong>Formato:</strong> ${data.seasons}</p>
    <p><strong>Áudio:</strong> ${data.lang}</p>
    <p><strong>Gênero:</strong> ${data.genre}</p>
  `;

  // Exibe o overlay (a classe 'show' no CSS define opacity:1 e pointer-events:all)
  document.getElementById('modalOverlay').classList.add('show');

  // Trava o scroll da página enquanto o modal está aberto
  document.body.style.overflow = 'hidden';
}

/**
 * Fecha o modal e restaura o scroll da página.
 */
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.body.style.overflow = ''; // restaura o scroll
}

/**
 * Fecha o modal se o usuário clicar no overlay (área escura ao redor).
 * Evita fechar ao clicar dentro do modal em si.
 *
 * @param {MouseEvent} event - Evento de clique no overlay
 */
function handleOverlayClick(event) {
  // Verifica se o clique foi diretamente no overlay (e não em um filho)
  if (event.target === document.getElementById('modalOverlay')) {
    closeModal();
  }
}

// Fecha o modal ao pressionar a tecla Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
