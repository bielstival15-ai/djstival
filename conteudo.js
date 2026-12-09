/* =====================================================================
   CONTEÚDO DO SITE DO DJ STIVAL — para atualizar o site, edite SÓ este arquivo.

   Regras simples:
   • Troque apenas o que está entre aspas '...'.
   • Não apague as vírgulas do fim das linhas nem os colchetes [ ] e chaves { }.
   • Linhas que começam com // são comentários (o site ignora).
   • Fotos e vídeos novos: envie o arquivo para a pasta img/ (fotos) ou
     media/ (vídeos) e escreva o caminho aqui, ex.: 'img/minha-foto.jpg'.
   ===================================================================== */

window.SITE = {

  /* ---------- APRESENTAÇÃO (topo do site) ---------- */
  nomeCompleto: 'Lucas Bastos',
  estilos: 'Psytrance · Progressive · Fullon',
  frase: 'DJ brasileiro de Psytrance, do Progressive melódico ao Fullon intenso.',

  /* ---------- CONTATOS ---------- */
  whatsapp: '5591981177875',          // só números: 55 + DDD + número
  whatsappTexto: '(91) 98117-7875',   // como o número aparece no site
  email: 'contato.djstival@gmail.com',
  assuntoEmail: 'Contratação DJ STIVAL',
  instagram: 'stival.dj',             // sem o @
  youtube: 'STIVAL-DJ',               // sem o @
  soundcloud: 'https://soundcloud.com/lucas-stival-378037749',

  /* ---------- BIOGRAFIA ----------
     O 1º parágrafo aparece sempre; os outros ficam em "Ler biografia completa".
     Para deixar uma palavra em negrito, use **assim**. */
  bioFoto: 'img/bio73.jpg',
  bioSubtitulo: '',
  bio: [
    'A relação de STIVAL com a música começou muito antes de sua trajetória como DJ. Desde a infância, esteve envolvido com o universo musical, passando pelo rock, experiências com bandas e diferentes processos de exploração sonora. Em 2010, descobriu a música eletrônica e encontrou no **Psytrance** um novo caminho para desenvolver sua expressão musical.',
    'À frente do projeto STIVAL, sua identidade sonora se desenvolve entre **Progressive e Full On**, explorando diferentes possibilidades de groove, melodias e atmosferas psicodélicas.',
    'Sua abordagem musical é guiada pela construção de experiências sonoras que vão além da intensidade. Cada apresentação é pensada a partir da relação entre ritmo, dinâmica e atmosfera, conectando diferentes texturas e elementos musicais em uma progressão natural.',
    'Com atenção à seleção musical e à narrativa de cada set, STIVAL busca criar apresentações envolventes, nas quais energia e musicalidade caminham juntas, proporcionando uma experiência que se transforma ao longo da pista.'
  ],
  // Os 3 destaques embaixo da biografia: [número grande, texto pequeno]
  numeros: [
    ['2010', 'na música eletrônica'],
    ['Progressive + Full\u00a0On', 'identidade sonora'],
    ['140–150', 'BPM'],
  ],

  /* ---------- GALERIA DE FOTOS (na ordem em que aparecem) ---------- */
  fotos: [
    'img/gal043.jpg',
    'img/gal057.jpg',
    'img/gal069.jpg',
    'img/gal096.jpg',
    'img/gal108.jpg',
    'img/gal031.jpg',
    'img/gal012.jpg'
  ],

  /* ---------- SETS ----------
     estilo: o nome do filtro (ex.: 'Psytrance', 'Techno'). Os filtros se criam sozinhos.
     O set com tocaAqui: true toca dentro do site (para trocar esse áudio, o arquivo
     precisa ser preparado antes). Os outros abrem o link no SoundCloud ou YouTube. */
  sets: [
    { titulo: 'Psytrance Fullon Contest', detalhe: 'Set completo · 29 min', estilo: 'Psytrance', capa: 'img/set1.jpg', onde: 'SoundCloud', tocaAqui: true,
      link: 'https://soundcloud.com/lucas-stival-378037749/set-psytrance-fullon-contest' },
    { titulo: 'Final Contest Planeta Move', detalhe: 'Psytrance Fullon', estilo: 'Psytrance', capa: 'img/set2.jpg', onde: 'SoundCloud',
      link: 'https://soundcloud.com/lucas-stival-378037749/set-psytrance-fullon-final' },
  ],

  /* ---------- VÍDEOS (MP4 leve; a capa é uma imagem do próprio vídeo) ---------- */
  videos: [
    { titulo: 'Na pista', arquivo: 'media/v-pista.mp4', capa: 'img/vp-pista.jpg' },
    { titulo: 'No palco', arquivo: 'media/v-palco.mp4', capa: 'img/vp-palco.jpg' },
  ],

  /* ---------- AGENDA ----------
     Uma linha por data, no formato ano-mês-dia. Datas que já passaram somem sozinhas.
     Se não tiver nenhuma data, aparece o aviso "Em breve".
     Exemplo (tire as // do começo para usar):
     { data: '2026-12-14', festa: 'Nome da festa', cidade: 'Belém, PA', link: 'https://link-do-ingresso' },
     mostrarAgenda: false esconde a seção "Próximas datas" e o item Agenda do menu.
     Para mostrar de novo, troque para true. */
  mostrarAgenda: false,

  agenda: [
  ],

  /* ---------- MATERIAL PARA CONTRATANTES ---------- */
  pastaMaterial: 'https://drive.google.com/drive/folders/1zyv4tDTAEYEv598YHhFZLW8vpC9ht1Vl?usp=sharing',

  /* ---------- CARD "PRESS KIT" (3 quadrados, na ordem; escreva LOGO para mostrar o logo) ---------- */
  fotosMaterial: ['img/mat019.jpg', 'img/mat085.jpg', 'LOGO'],

  /* ---------- ENCERRAMENTO (foto do fim do site) ---------- */
  fotoFinal: 'img/hero-fone.jpg',
};
