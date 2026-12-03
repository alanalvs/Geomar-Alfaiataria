# Geomar Alfaiataria — auditoria do catálogo

3 de dezembro de 2026. Referência anterior às alterações: commit `9bbd3de`.

## Avaliação

A composição em oito capítulos funciona bem. A costura guia a leitura, a passarela dá espaço às peças femininas e a prancha explica o trabalho do ateliê com mais clareza do que uma sequência de fotografias conseguiria sozinha. A base do Gemini Neon também favorece a manutenção. Os dados do catálogo, os links de atendimento e os componentes editoriais já estavam separados das seções.

O principal ganho apareceu durante a rolagem em Full HD. A cadência observada passou de **28,2 para 68,6 atualizações por segundo**. Na largura de smartphone, a diferença ficou abaixo de uma atualização por segundo. A série mede callbacks de animação em navegador local. A taxa de apresentação em uma tela física depende também do dispositivo e de seu compositor.

## Diagnóstico e mudanças

| Área | Evidência na implementação original | Alteração |
| --- | --- | --- |
| Textura de linho | As oito seções combinavam um filtro SVG de ruído e mistura de camadas. Em Full HD, uma passagem diagnóstica com a textura desligada resultou em P95 de 13,5 ms. | Duas pequenas amostras rasterizadas do ruído original recompõem a textura clara e escura. O navegador repete os pixels com a opacidade já incorporada. |
| Costura contínua | O traço abrangia o documento. Cada atualização escrevia o deslocamento e consultava duas posições no SVG para orientar a agulha. Ocultar apenas a costura levou o P95 a 26,6 ms em uma passagem independente. | A curva é amostrada quando sua geometria muda. Durante a rolagem, a posição e a tangente vêm desses pontos. Um único ScrollTrigger atualiza o fio e a agulha. As duas intervenções diagnósticas têm custos sobrepostos. |
| Fotografias e microinterações | Cada moldura criava dois gatilhos verticais. Na passarela, fotografias podiam concluir sua entrada enquanto ainda estavam fora da área horizontal visível. Os cantos mudavam de largura e altura no hover. | A moldura inicia a revelação direcional uma vez, quando entra na área visível, e desconecta o observador. As marcas de registro crescem por transformação a partir dos próprios cantos. |
| Prancha de confecção | O rótulo ativo seguia cinco frações iguais da rolagem, enquanto a tesoura, a agulha e o acabamento seguiam tempos diferentes. O pontilhado final era aplicado por um callback de conclusão. | O texto acompanha o tempo real da animação. Corte, pespontos e acabamento podem ser percorridos para a frente e para trás. O descarte da timeline restitui o desenho estático ao mudar a preferência de movimento. |
| Navegação e React | O capítulo ativo atualizava a raiz do catálogo. O cabeçalho, a barra e o botão flutuante mantinham listeners próprios de rolagem. Cada consumidor observava a preferência de movimento. | A mudança de capítulo atualiza o bloco de navegação. A barra e os limiares usam o ScrollTrigger existente. Uma assinatura da preferência atende toda a árvore. O indicador da abertura pausa fora da seção. |
| Teclado e movimento reduzido | Em 1366 px com movimento reduzido, o terceiro cartão feminino começava em x = 1816 px. O índice sobreposto permitia que o foco saísse para o conteúdo ao fundo. | Os três cartões ficam empilhados no modo reduzido. No modo animado, a passarela acompanha o cartão que recebe foco. O índice usa diálogo nativo, aceita Escape, devolve o foco ao acionador e permite rolar o próprio conteúdo em telas baixas. |
| Fotografias e carregamento | A abertura era ampliada artificialmente de 1024 para 1600 px durante a extração. A foto do punho ocupava 80 × 96 px e usava arquivo de 1200 × 1800 px. | A abertura usa o recorte nativo de 1024 × 860 px e tem preload. O punho usa 240 × 360 px. Os dois arquivos passaram de 132,8 para 47,5 kB no total. As imagens editoriais mantêm dimensões explícitas e carregamento sob demanda. |

A roda e o toque continuam usando a rolagem nativa. O deslocamento suave é solicitado pelos controles de navegação e respeita a preferência do visitante. O projeto usa React, React DOM e GSAP na aplicação. Sharp continua restrito à extração. A única dependência acrescentada foi a tipagem de Node para a configuração de build.

## Comparativo de rolagem

Duas builds de produção, servidas por HTTP local na mesma máquina Windows. Chrome 158 em modo headless, mesma viewport e DPR 1 por par de testes, sem limitação artificial de CPU. Cada passagem abriu uma página em contexto novo, aguardou as fontes e a entrada da abertura, e percorreu todo o catálogo em nove segundos por `requestAnimationFrame`. O percurso mediu 12.725 px em Full HD e 16.480 px na largura de smartphone. Cada célula apresenta a mediana de três passagens. O ensaio de toque foi executado separadamente.

| Medida | 1920 × 1080 original | 1920 × 1080 revisado | 390 × 844 original | 390 × 844 revisado |
| --- | ---: | ---: | ---: | ---: |
| Atualizações de animação por segundo | 28,2 | 68,6 | 75,0 | 74,6 |
| P95 do intervalo entre atualizações | 79,9 ms | 26,6 ms | 13,4 ms | 13,5 ms |
| Intervalos acima de 25 ms em 9 s | 141 | 53 | 0 | 2 |
| Consultas SVG a `getPointAtLength` durante o percurso | 528 | 90 | 1.406 | 60 |
| Long tasks observadas durante o percurso | 0 | 0 | 0 | 0 |

Em Full HD, as três passagens entregaram 177, 257 e 254 intervalos antes, e 590, 634 e 617 depois. Permanecem intervalos acima do orçamento de 16,7 ms de uma tela de 60 Hz. As consultas de geometria restantes concentram-se nos breves trajetos da tesoura e da agulha da prancha.

Em uma captura complementar do Chrome DevTools Protocol, o React registrou 26 commits no percurso original e 21 no revisado. O navegador continuou executando pintura e rasterização nas duas versões. A contagem de frames efetivamente apresentados pelo compositor ficou fora do alcance deste ensaio.

## Carregamento, SEO e publicação

Lighthouse 12.6.1, preset desktop, uma navegação por versão no mesmo servidor estático local. O teste mede a abertura do catálogo.

| Indicador | Original | Revisado |
| --- | ---: | ---: |
| Performance | 96 | 96 |
| Acessibilidade / boas práticas / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| Maior pintura de conteúdo (LCP) | 1,15 s | 1,14 s |
| Tempo total de bloqueio (TBT) | 26 ms | 41 ms |
| Deslocamento acumulado de layout (CLS) | 0,0024 | 0,0018 |

O JavaScript comprimido passou de 134,23 para 134,82 kB. O conjunto de arquivos em `dist/assets` caiu de 1.539.913 para 1.427.506 bytes. Esse total inclui os recursos de todos os capítulos, inclusive os carregados mais tarde.

O HTML inicial já contém título, descrição, idioma, favicon vetorial e dados para compartilhamento. A imagem social mede 1200 × 630 px. A build prepara URLs absolutas de compartilhamento e canonical com `VITE_SITE_URL` ou com o domínio de produção em `VERCEL_PROJECT_PRODUCTION_URL`. Foi gerada uma segunda build com domínio de teste para conferir o HTML entregue a robôs sem JavaScript.

**Prontidão para a Vercel:** a build estática passou na checagem TypeScript e foi exercitada no navegador. O projeto mantém a saída em `dist` e o cache de assets com hash. O domínio público definitivo, a CDN e a prévia efetiva do WhatsApp dependem de uma publicação real. Os testes de contato conferiram destino, número, mensagem e atributos dos links localmente.

## Validação funcional e visual

- **Desktop.** Chrome em 1366 × 768, 1920 × 1080 e 2560 × 1440. Navegação pelos oito capítulos, movimento lento e rápido pela roda, abertura e fechamento do índice, filtro de tecidos e retorno à abertura. Os três links femininos receberam foco visível dentro da passarela em 1366 × 768.
- **Tablet e smartphones.** Chrome com emulação de toque em 820 × 1180, 390 × 844 e 320 × 568. Testes de toque nos links do índice e gesto de deslizar. As páginas mantiveram a largura da viewport. O índice ofereceu acesso a todos os capítulos também na tela mais curta.
- **Movimento e redimensionamento.** A mudança de preferência em tempo de execução liberou os dois capítulos fixados. A passagem repetida pelo breakpoint de 1024 px recompôs as duas fixações no desktop. Na prancha, a leitura das etapas seguiu 1, 2, 3, 4, 5, 3, 1 no ensaio de ida e volta.
- **Recursos e memória.** Em 12 ciclos instrumentados de redimensionamento e alternância da preferência, o Chrome contou um documento, 1.138 nós e 222 listeners após coleta de lixo em cada ciclo. O heap passou de aproximadamente 3,8 para 4,5 MiB nesse ensaio curto. Há uma assinatura ativa da preferência de movimento.
- **Conteúdo e contato.** As 19 instâncias de imagem decodificaram em desenvolvimento e produção. Os 17 links de WhatsApp presentes com o índice fechado apontaram para o número do catálogo com mensagem para Rafaela. O botão flutuante sai da navegação por teclado enquanto está oculto.
- **Acessibilidade e compatibilidade.** O axe não apontou violações no cenário móvel exercitado com as regras WCAG A/AA selecionadas. A navegação também foi exercitada no Firefox desktop e em WebKit com viewport móvel. O Firefox exibiu seu aviso de desempenho sobre posicionamento vinculado à rolagem. Os testes funcionais no Chrome e no WebKit terminaram sem erro de aplicação.
- **Direção de arte.** Capturas comparativas da abertura, masculino, feminino, confecção e contato foram inspecionadas em 1366 e 390 px. A fotografia, a paleta, o monograma e a hierarquia editorial continuam reconhecíveis. O refinamento perceptível está no momento em que cada foto se abre e na correspondência entre a ferramenta desenhada e o texto da etapa.

Uma passagem do benchmark móvel registrou `ERR_NO_BUFFER_SPACE` no carregamento de um recurso. As outras duas passagens e a verificação independente de decodificação concluíram sem o erro. O catálogo mantém as fontes do Google com fallback local. O ensaio não mediu trackpad físico, aparelhos iOS ou Android reais, consumo de VRAM ou telas físicas de 120/144 Hz.

## Próxima exploração criativa

Uma ampliação da trama acionada pelo visitante permitiria comparar sarja, linho e tricoline antes da consulta por WhatsApp. A qualidade dessa ideia depende de novas fotografias macro do próprio ateliê. Para o encerramento, vale prototipar o encontro da agulha com o olhal do monograma, usando o arremate que já existe no capítulo de contato. Ambas as ideias ficam para uma revisão de direção de arte.

## Arquivos da revisão

| Área | Arquivos |
| --- | --- |
| Entrada e configuração | `index.html`, `vite.config.ts`, `package.json`, `package-lock.json`, `src/main.tsx`, `src/App.tsx` |
| Navegação e preferência | `src/hooks/useReducedMotion.ts`, `src/hooks/usePastScrollPosition.ts`, `src/utils/navigation.ts`, `src/components/ChapterRail.tsx`, `EditorialHeader.tsx`, `FloatingWhatsApp.tsx`, `ScrollProgressBar.tsx` |
| Animações e estilo | `src/components/animations/SewingSpine.tsx`, `TailoringBlueprint.tsx`, `src/components/StitchFrame.tsx`, `src/styles/index.css` |
| Capítulos | `src/sections/HeroSection.tsx`, `HeritageSection.tsx`, `MensCollectionSection.tsx`, `WomensCollectionSection.tsx`, `ContactSection.tsx` |
| Assets e catálogo | `src/data/catalog.ts`, `scripts/extract-pdf-assets.mjs`, `src/assets/images/hero-shirt.webp`, `atelier-white-cuff.webp`, `src/assets/linen-light.png`, `linen-shade.png` |
| Documentação | `README.md`, `AUDITORIA.md` |
