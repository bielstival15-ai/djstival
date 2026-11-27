# Como editar o site do DJ STIVAL

Quase tudo o que aparece no site está em **um único arquivo: `conteudo.js`**.
Para mudar um texto, um link, uma data ou uma foto, abra esse arquivo, troque o que está entre aspas `'...'` e salve.

## Regras de ouro
- Troque só o que está **entre aspas**.
- **Não apague** vírgulas do fim das linhas, nem `[ ]` ou `{ }`.
- Linhas que começam com `//` são comentários; o site ignora.

## O que dá para mudar no `conteudo.js`

| Quero mudar… | Onde no arquivo |
|---|---|
| Frase e estilos do topo | `estilos` e `frase` |
| WhatsApp, e-mail, Instagram, YouTube, SoundCloud | bloco **CONTATOS** (vale para o site inteiro) |
| Biografia | lista `bio` (use `**palavra**` para negrito) |
| Os 3 números da biografia | lista `numeros` |
| Fotos da galeria | lista `fotos` (ordem = ordem no site) |
| Sets | lista `sets` (os filtros se criam sozinhos pelo `estilo`) |
| Vídeos | lista `videos` |
| **Agenda** | lista `agenda`: uma linha por data. Datas passadas somem sozinhas |
| Pasta de fotos e logo | `pastaMaterial` |
| Foto do final do site | `fotoFinal` |

## Exemplo: colocar uma data na agenda
```
agenda: [
  { data: '2026-12-14', festa: 'Nome da festa', cidade: 'Belém, PA', link: 'https://link-do-ingresso' },
],
```
Sem link de ingresso? Apague a parte `, link: '...'`.

## Fotos e vídeos novos
1. Envie a foto para a pasta `img/` (JPG de até ~300 KB) ou o vídeo para `media/` (MP4 leve).
2. Escreva o caminho no `conteudo.js`, por exemplo `'img/foto-nova.jpg'`.

Vídeos do iPhone (.MOV) e sets em áudio precisam ser convertidos antes para tocar rápido em qualquer celular.
