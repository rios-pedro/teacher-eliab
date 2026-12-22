# Teacher Eliab Henrique — "Inglês sem legenda"

Landing page do professor de inglês Eliab Henrique. React + Vite + TypeScript + Tailwind v4.
Conceito, cores, tipografia e componentes seguem o `DESIGN.md` (cinema + pôster + game).

## Rodar

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # type-check + build de produção em dist/
```

## Estrutura

```
src/
  App.tsx                 # monta as seções + botão flutuante (mobile)
  index.css               # tokens (cores claro/noturno, fontes) e componentes
  lib/whatsapp.ts         # número e mensagens por origem
  components/
    Subtitle.tsx          # legenda PT/EN que troca ao toque (elemento memorável)
    FilmFrame.tsx         # quadro de filme (faixas pretas + cena + legenda)
    ui.tsx                # WhatsAppButton (degrau 4px) + Sticker
    art/Icons.tsx         # ilustrações próprias (traço 5px): balão, claquete,
                          # controle, fita, maleta, café, reunião, mascote
    sections/             # Abertura, TreineCena (minijogo), Professor, Players,
                          # ComoFunciona, Duvidas, Continue
```

## Pendentes do Eliab (não publicados — nada inventado)

Estes itens estão marcados como `[PREENCHER]` no DESIGN.md e **não** aparecem no site
até receberem conteúdo real:

- **Formação do professor** — `src/components/sections/Professor.tsx`, const `FORMACAO`
  (vazia = linha não renderiza).
- **Online/presencial, duração e formato das aulas** — hoje a FAQ remete ao WhatsApp
  ("a gente combina no WhatsApp"), sem afirmar o que ainda não foi definido.
  Ajuste em `src/components/sections/Duvidas.tsx`.
- **Depoimentos** — entram entre "Como funciona" e "Dúvidas" quando houver frases
  reais e autorizadas (DESIGN.md §8). Ainda não há seção publicada.

## WhatsApp

Número em `src/lib/whatsapp.ts`: `556198712118` (+55 61 9871-2118).
**Testar o link antes de divulgar.** Se não abrir, trocar `PHONE` para a forma de
9 dígitos: `5561998712118` (DESIGN.md §9).

## Foto

`public/eliab.webp` — retrato na seção do professor, recortado em 4:5 via `object-fit`.
Troque o arquivo por uma versão em melhor resolução quando o Eliab enviar.

## Fundos das cenas (quadros de filme)

`public/scenes/cafe.jpg`, `gamer.jpg`, `reuniao.jpg` — fotos de banco (Unsplash,
licença livre) usadas como fundo dos quadros de filme na abertura e no minijogo.
Entram sob uma tinta verde (`.film-tint` em `index.css`) que as casa com a paleta.
São placeholders: troque por fotos próprias (mesmo nome, ~16:9) quando tiver.
Mapeamento: café → abertura + cena "No café"; gamer → "Jogo online"; reuniao → "Reunião".
