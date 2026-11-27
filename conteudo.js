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
  bioFoto: 'img/foto03.jpg',
  bioSubtitulo: 'o STIVAL · DJ desde 2024',
  bio: [
    'Começou na música aos 12 anos tocando em **bandas de rock**. Rodou cidades e estados e ganhou experiência dentro de estúdios de gravação.',
    'Em 2010 foi fisgado pela **música eletrônica** e mergulhou no universo do **Psytrance**. Em 2022 começou a estudar discotecagem por conta própria e depois se aperfeiçoou com o **DJ Thiago Ferro**, seu mentor.',
    'Em 2024 nasceu o **projeto STIVAL**, primeiro em festas privadas. Em 2025 veio a estreia oficial. No palco, passeia pelo **Progressive** melódico e pelo **Fullon** mais sério, buscando atmosferas profundas e dançantes.',
  ],
  // Os 3 destaques embaixo da biografia: [número grande, texto pequeno]
  numeros: [
    ['2024', 'nasce o projeto'],
    ['2025', 'estreia oficial'],
    ['140–150', 'BPM'],
  ],

  /* ---------- GALERIA DE FOTOS (na ordem em que aparecem) ---------- */
  fotos: [
    'img/g02.jpg', 'img/g03.jpg', 'img/g04.jpg', 'img/g05.jpg', 'img/g06.jpg',
    'img/g07.jpg', 'img/g08.jpg', 'img/g11.jpg', 'img/g12.jpg', 'img/g13.jpg',
    'img/g14.jpg', 'img/g15.jpg', 'img/g16.jpg', 'img/g17.jpg',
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
    { titulo: 'Full On Groove', detalhe: 'Psytrance · 1h09', estilo: 'Psytrance', capa: 'img/set3.jpg', onde: 'YouTube',
      link: 'https://www.youtube.com/watch?v=hM6PFN9wwrY' },
    { titulo: 'Fullon e Progressive', detalhe: 'DJ Set · 1h08', estilo: 'Psytrance', capa: 'img/set4.jpg', onde: 'YouTube',
      link: 'https://www.youtube.com/watch?v=7q6ZkRvKrUU' },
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
     { data: '2026-12-14', festa: 'Nome da festa', cidade: 'Belém, PA', link: 'https://link-do-ingresso' }, */
  agenda: [
  ],

  /* ---------- MATERIAL PARA CONTRATANTES ---------- */
  pastaMaterial: 'https://drive.google.com/drive/folders/1zyv4tDTAEYEv598YHhFZLW8vpC9ht1Vl?usp=sharing',

  /* ---------- ENCERRAMENTO (foto do fim do site) ---------- */
  /* ---------- FOTOS DO CARD "FOTOS E LOGO" (3 fotos, na ordem) ---------- */
  fotosMaterial: ['img/mat43.jpg', 'img/mat85.jpg', 'img/mat101.jpg'],

  fotoFinal: 'img/hero-fone.jpg',
};
