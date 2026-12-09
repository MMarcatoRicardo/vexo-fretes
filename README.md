# VEXO Fretes

**Estudo de caso de um app de fretes sob demanda: da pesquisa com usuários ao protótipo navegável.** O VEXO conecta
quem precisa transportar alguma coisa (uma mudança, um móvel, o estoque da loja) a motoristas autônomos verificados,
com preço antes de fechar, rastreamento ao vivo e registro da entrega.

[![Estudo de caso](https://img.shields.io/badge/estudo%20de%20caso-online-2563EB?style=for-the-badge)](https://mmarcatoricardo.github.io/vexo-fretes/)
[![Protótipo](https://img.shields.io/badge/prot%C3%B3tipo-naveg%C3%A1vel-0A2540?style=for-the-badge)](https://mmarcatoricardo.github.io/vexo-fretes/prototipo/)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-DBEAFE?style=for-the-badge)](LICENSE)

![Tour pelo protótipo: pedido, escolha do motorista, pagamento, rastreamento e entrega](docs/img/vexo-fretes-tour.gif)

Projeto em equipe do **1º período de Engenharia de Software** da Universidade Positivo (1º semestre de 2026), feito
em três disciplinas: **Prototipagem de Sistemas Computacionais** (requisitos, processos e fluxos), **Interface e
Jornada do Usuário** (personas, jornada, wireframes e interface) e **Engenharia de Prompt e Aplicações em IA**
(um assistente no Google Gemini que orça o frete).

| | |
|---|---|
| Estudo de caso | https://mmarcatoricardo.github.io/vexo-fretes/ |
| Protótipo navegável (14 telas no celular) | https://mmarcatoricardo.github.io/vexo-fretes/prototipo/ |
| Versão para computador (3 telas) | https://mmarcatoricardo.github.io/vexo-fretes/prototipo/?modo=computador |
| Design system | https://mmarcatoricardo.github.io/vexo-fretes/prototipo/design-system.html |

E se você errar o endereço, a [página 404](https://mmarcatoricardo.github.io/vexo-fretes/qualquer-coisa) vira um
joguinho: solte as caixas na hora certa para carregar o caminhão.

## O processo

| Etapa | O que foi feito | Onde ver |
|---|---|---|
| 1. Problema | Frete no Brasil ainda é combinado por indicação e WhatsApp: preço no achismo, carga sem rastreio, acordo sem registro | [Estudo de caso](https://mmarcatoricardo.github.io/vexo-fretes/#problema) |
| 2. Pesquisa | Formulário com 16 perguntas, 11 respostas (mar–abr/2026). 9 de 11 deram nota máxima ao rastreamento em tempo real | [Pesquisa](https://mmarcatoricardo.github.io/vexo-fretes/#pesquisa) |
| 3. Personas | Maria Aparecida (55, pouco digital), Carlos Eduardo (35, prático) e Rafael (22, contrata toda semana), com mapa de empatia e jornada | [Personas](https://mmarcatoricardo.github.io/vexo-fretes/#personas) |
| 4. Requisitos e fluxos | 30 requisitos funcionais, 8 não funcionais, 30 histórias de usuário, 22 casos de uso, Business Model Canvas, BPMN e DFD em quatro perspectivas | [Requisitos](https://mmarcatoricardo.github.io/vexo-fretes/#fluxos) · [`docs/diagramas`](docs/diagramas) |
| 5. Design | Sitemap, wireframes no papel, em média fidelidade e em alta fidelidade, com design system próprio | [Do papel ao pixel](https://mmarcatoricardo.github.io/vexo-fretes/#evolucao) |
| 6. Protótipo | 14 telas de celular ligadas no mapa de transições do Figma, com uma nota sobre cada tela, e 3 telas adaptadas para o computador | [Protótipo](https://mmarcatoricardo.github.io/vexo-fretes/prototipo/) |
| 7. Avaliação | Avaliação heurística (Nielsen e Norman): 6 problemas, nenhum crítico; 2 já corrigidos no protótipo publicado | [Avaliação](https://mmarcatoricardo.github.io/vexo-fretes/#avaliacao) |
| 8. IA (GEM) | Agente no Google Gemini que calcula a cubagem, escolhe o veículo, orça o frete e gera o contrato, ancorado em quatro arquivos da equipe (tabela de preços, guia de capacidade, dicionário de cubagem e contrato). O site tem um simulador com a mesma lógica | [GEM](https://mmarcatoricardo.github.io/vexo-fretes/#gem) |

## Antes × depois

O repositório começou com quatro diagramas soltos, enviados pelo navegador. As telas existiam como páginas
isoladas, sem ligação entre elas, e a página inicial falava com o professor ("RF01 → RF27"), não com quem chega.

Nesta versão:

- **Estudo de caso** contando o processo: a conversa de WhatsApp que mostra o problema, a pesquisa ligada às decisões,
  a jornada de cada persona etapa por etapa, os diagramas com zoom e destaque ao passar o mouse, a evolução das telas
  num controle deslizante, o laudo da avaliação e um simulador da lógica do GEM.
- **Protótipo navegável:** no celular e no computador; as telas seguem o fluxo real, o próximo toque pisca (dá para
  desligar) e as ações que não foram prototipadas avisam isso em vez de não fazer nada.
- **Diagramas legíveis:** os DFDs foram renderizados em SVG a partir do Mermaid original, o BPMN usa o SVG exportado
  do bpmn.io e o canvas foi remontado em HTML a partir do PDF.
- **Duas correções da avaliação heurística aplicadas:** confirmação antes de cancelar um frete pago e retorno ao
  copiar o código Pix.
- Open Graph, ícones, página 404 interativa e este README.

As telas são as originais da disciplina. A única mudança nelas são os scripts [`prototipo/telas/nav.js`](prototipo/telas/nav.js)
e [`prototipo/web/nav-web.js`](prototipo/web/nav-web.js), que ligam os botões (e, no celular, aplicam as duas correções).

## Equipe

| Integrante | Função | Etapas em que respondeu | GitHub |
|---|---|---|---|
| Lucas Markovicz Costa | Pesquisa e requisitos | Pesquisa com usuários | [@Lucasmkz](https://github.com/Lucasmkz) |
| Felipe Antonelli Bueno | Design de UX | Pesquisa, personas, jornada, média fidelidade, GEM | [@Felipe-Antonelli](https://github.com/Felipe-Antonelli) |
| Rafael Gustavo de França Lima | Design de UI | Mapa das telas, wireframes no papel, média fidelidade, design system | |
| Ricardo Medeiros Marcato | Desenvolvimento back-end | Mapa das telas, design system, alta fidelidade, GEM | [@MMarcatoRicardo](https://github.com/MMarcatoRicardo) |
| Daniel Ribeiro da Costa | Desenvolvimento front-end | Personas, alta fidelidade | [@Dev-daniel-01](https://github.com/Dev-daniel-01) |
| Rafael Leonardo Fernandes de Lima Leal | Prototipação e testes | Wireframes no papel, GEM | |

Todos participaram de todas as etapas; a tabela segue o registro de evidências do relatório de Interface.

**Orientação:** Prof. Welington Soares e Prof. Evandro Zatti (Prototipagem de Sistemas Computacionais), Prof. Fabricio
Olivo (Interface e Jornada do Usuário) e Prof. Sedenilson (Engenharia de Prompt e Aplicações em IA).

## Estrutura

| Caminho | O quê |
|---|---|
| `index.html`, `css/`, `js/` | Página do estudo de caso |
| `prototipo/index.html` | Player do protótipo (celular ou computador + nota de cada tela) |
| `prototipo/telas/` | As 14 telas de alta fidelidade e o `nav.js` que liga o fluxo |
| `prototipo/web/` | As 3 telas da versão para computador e o `nav-web.js` |
| `prototipo/design-system.html` | Paleta, tipografia, grade e componentes |
| `img/` | Prints das telas, esboços e wireframes (WebP) e os diagramas em SVG (`img/diagramas`) |
| `docs/diagramas/` | Originais: BPMN (`.bpmn` editável e PNG), casos de uso, DFD (PDF e Mermaid) e Business Model Canvas |
| `404.html` | Página de erro com o jogo "Carregue o caminhão" |

## Como rodar localmente

É um site estático, sem build:

```bash
git clone https://github.com/MMarcatoRicardo/vexo-fretes.git
cd vexo-fretes
python -m http.server 8000
```

Abra `http://localhost:8000`. O protótipo precisa de um servidor (não abre direto pelo arquivo) porque o player
conversa com as telas por `postMessage`.

## Tecnologias

- **Pesquisa:** Google Forms.
- **Modelagem:** BPMN (bpmn.io), UML (casos de uso) e DFD (Mermaid).
- **Design:** Figma (wireframes, alta fidelidade e protótipo com transições).
- **IA:** Google Gemini (GEM com instrução própria e base de conhecimento em CSV, PDF e DOCX).
- **Versão publicada:** HTML, CSS e JavaScript puros, fonte Inter, GitHub Pages.

## O que não está aqui

Os relatórios completos das disciplinas não foram publicados (têm dados dos alunos e trechos dos enunciados), nem a
planilha de respostas da pesquisa (só os números agregados aparecem no estudo de caso), os slides dos professores e o
vídeo de apresentação. Fotos da equipe também não estão aqui.

Nomes, endereços, placas e valores que aparecem nas telas são fictícios. O VEXO é um projeto de estudo, não um
serviço real.

## Licença

[MIT](LICENSE) · Ricardo Medeiros Marcato, 2026. O conteúdo de pesquisa e design é da equipe listada acima.
