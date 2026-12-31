# 2026, um capítulo com um fim meio paia

> Especificação criativa e funcional para uma apresentação web interativa de Ano-Novo. Implementar o site completo a partir deste documento, incluindo o conteúdo, a direção visual, as interações e as transições descritas. O roteiro abaixo é a referência para a experiência final.

## 1. Contexto e objetivo

O site é um pequeno presente digital de Ano-Novo de Dimas para uma prima que vai passar a virada de 2026 para 2027 no hospital, devido a uma apendicite. Ela e a família passaram por outras dificuldades durante o ano. Dimas não tem contato próximo com ela há anos, viu a situação no Instagram e decidiu fazer uma gentileza.

A experiência deve proporcionar alguns minutos de distração, começar com humor leve e, aos poucos, transmitir esperança, fé em Deus e tranquilidade diante do próximo ano. Deve funcionar como um pequeno conto ilustrado que a pessoa conduz com os próprios toques.

A mensagem essencial é esta:

- Um ano difícil pode ser lembrado como uma fase ruim da vida. Ele não precisa definir toda a história da pessoa.
- Mesmo em momentos difíceis, que ela e sua família continuem depositando sua fé e esperança em Deus. Com tempo, união e esforço, é possível encontrar caminhos para se recuperar e reconstruir.
- 2027 é uma nova parte da história, que ainda será escrita. Não controlamos todos os acontecimentos, mas podemos fazer escolhas sobre o que estiver ao nosso alcance.
- Ninguém precisa resolver o ano inteiro agora. Basta considerar o dia que está vivendo.
- Também não é preciso se cobrar por produzir, melhorar, conquistar algo ou estar bem todos os dias. Descansar e respeitar o próprio ritmo são escolhas legítimas.

**Tom:** informal, gentil, discretamente engraçado e sincero. O humor é sobre o roteiro absurdo de 2026, nunca sobre a dor, as perdas ou a situação médica da prima. Evitar fingir proximidade, exigir uma resposta ou sugerir que é preciso estar feliz. Não atribuir as dificuldades a uma vontade punitiva de Deus, nem prometer que tudo necessariamente ficará bem.

**Entrega:** uma SPA estática, gratuita de hospedar, direcionada ao celular, com oito telas em sequência. Duração aproximada de 3–4 minutos, sem contar o filme recomendado.

## 2. Conceito criativo

### Título do presente

**2026, um capítulo com um fim meio paia**

Subtítulo opcional para metadados: **Uma página de cada vez.**

A experiência representa o fim de um capítulo de um livro e a abertura do seguinte. A visita não é uma retrospectiva tradicional de fotos e acontecimentos. É uma história fictícia sobre uma editora imaginária que deixou passar um roteiro de qualidade duvidosa, seguida de uma reflexão sobre como a história real pode continuar.

### Elemento recorrente — o marcador de página

Um pequeno peixe de papel dobrado, cor de terracota, funciona como marcador de página do livro. É um detalhe visual original e delicado que também antecipa a indicação do filme _Josee, o Tigre e o Peixe_.

Ele aparece na capa, no parecer editorial, no ingresso do filme e na transição para a página de 2027. Nas telas reflexivas, fica discreto no canto. Na última, repousa ao lado do livro aberto.

Ele não precisa ter olhos, boca, voz, diálogo independente ou animações elaboradas. O elemento é um recorte de papel simples, repetido para dar continuidade visual e tornar o site memorável.

### Evolução emocional e cromática

| Telas | Sensação                  | Paleta                                                        |
| ----- | ------------------------- | ------------------------------------------------------------- |
| 1–2   | Curiosidade e humor       | Noite azul-marinho, papel bege, carimbos terracota            |
| 3     | Pausa e entretenimento    | Azul oceânico, turquesa lavado, dourado suave                 |
| 4–5   | Reflexão e esperança      | Azul da hora azul, papel marfim, luz âmbar                    |
| 6–7   | Alívio e liberdade        | Papel claro, tons quentes e luz crescente                     |
| 8     | Encerramento e celebração | Amanhecer dourado e azul, ou céu estrelado conforme a escolha |

O contraste entre o começo noturno e o encerramento mais luminoso sugere a passagem para o próximo capítulo. A mudança deve ser gradual.

## 3. Direção artística e interface

### Estética

- Livro ilustrado contemporâneo, com aquarela, guache e textura de papel muito discreta.
- Pequena influência de ilustração editorial japonesa pelo uso contemplativo da luz, da natureza e do espaço negativo. Usar arte própria, sem imitar personagens, cenas ou o traço específico do filme.
- O papel, o peixe, a água e a luz são motivos visuais que se repetem.
- Visual aconchegante, delicado, com aparência de presente artesanal. Evitar neon, glassmorphism, interfaces de dashboard, estética infantil exagerada e telas com vários cartões genéricos.
- Usar ilustrações como parte da composição narrativa, em vez de apenas imagens retangulares decorativas atrás do texto.

### Paleta

| Nome              | Cor       | Aplicação                               |
| ----------------- | --------- | --------------------------------------- |
| Noite             | `#17283D` | Capa e fundos noturnos                  |
| Azul oceano       | `#376477` | Tela do filme                           |
| Marfim            | `#F6EFE2` | Papel e superfícies de leitura          |
| Tinta             | `#34322E` | Texto sobre fundos claros               |
| Terracota         | `#B85443` | Peixe, carimbos, pequenos acentos       |
| Âmbar             | `#D6A66B` | Luz, partículas, detalhes de celebração |
| Verde acinzentado | `#748B7B` | Detalhes tranquilos do encerramento     |

Usar as cores de tinta e de marfim para manter contraste suficiente. Tons dourados funcionam melhor como acentos, não como texto pequeno.

### Tipografia

- Títulos: serifada editorial, com personalidade de livro, por exemplo Lora ou Fraunces.
- Corpo e controles: uma sans-serif humanista e confortável, por exemplo DM Sans, ou uma boa pilha de fontes do sistema.
- Se possível, usar fontes locais já presentes no projeto. Evitar tornar a experiência dependente de requisições externas.
- No celular, título entre 28 e 38 px; corpo entre 17 e 19 px; entrelinha de aproximadamente 1,55. Botões com área de toque de pelo menos 44 px.

### Layout compartilhado

A experiência tem uma tela por vez, ocupando a janela, com rolagem vertical natural quando necessário. A organização básica no celular:

1. Topo discreto, com uma ação de voltar a partir da segunda tela e pequenos pontos de progresso.
2. Ilustração principal, geralmente ocupando de 35% a 45% da área.
3. Título e conteúdo em uma composição de leitura agradável.
4. Ação principal na parte inferior; ações complementares aparecem perto dela e têm menos destaque.

Não colocar cabeçalho de site institucional, menus, rodapés longos ou contagem regressiva. A pessoa deve conseguir abrir o presente no navegador interno do Instagram em qualquer horário, antes ou depois da meia-noite.

No desktop, usar um livro central com largura controlada, fundo ilustrado nas laterais, ou dividir arte e texto em duas áreas balanceadas. O celular é a referência principal.

## 4. Roteiro detalhado das oito telas

Cada tela tem o texto que deve aparecer, o direcionamento de imagem, a interação e a passagem para a próxima. Os pequenos títulos de identificação do roteiro servem para os desenvolvedores e não precisam aparecer na interface.

### Tela 1 — A capa do capítulo

**Id:** `cover`

**Propósito:** despertar curiosidade imediatamente e avisar que ela recebeu algo diferente de uma mensagem genérica de Ano-Novo.

**Texto visível**

> # 2026, um capítulo com um fim meio paia
>
> Depois de 12 meses, fica a impressão de que ninguém revisou o roteiro desse capítulo da sua vida.
>
> Mas hoje, já que chegamos à última página, preparei uma coisinha para você melhorar pelo menos essa última página.

Botão: **Abrir o livro**

**Composição e imagem**

A imagem é a capa de um livro azul-marinho fechado sobre uma superfície de madeira escura, com uma ou duas estrelas de papel e o peixe terracota saindo das páginas. Luz dourada lateral. O livro parece um objeto que pode ser tocado. O título real deve ser HTML sobre a composição ou logo abaixo; não pedir para a IA de imagem desenhar letras.

**Interação**

Tocar no livro ou no botão aciona a abertura do livro. O botão é a ação principal acessível por teclado. Aos poucos, pode haver um movimento discreto do marcador de página sugerindo que o livro pode ser aberto.

**Transição**

A capa se inclina levemente para a esquerda enquanto um plano marfim entra da direita e ocupa a área do livro. Em 450–550 ms, o papel claro toma conta da tela e mostra o parecer sobre 2026. Fazer com CSS e duas camadas sobrepostas, sem precisar de livro 3D.

---

### Tela 2 — O público avalia a temporada

**Id:** `review`

**Propósito:** arrancar um sorriso e fazer a prima participar da experiência.

**Texto visível**

> # Antes de encerrar 2026...
>
> Dê uma avaliação sincera do fim deste ano.

Três ações, apresentadas como botões em papel, com espaço maior para leitura:

- **Meio paia.**
- **O roteirista perdeu a mão.**
- **Quero conversar com o responsável.**

Ao escolher, revelar uma resposta correspondente, no mesmo lugar da tela, dentro de um pequeno parecer carimbado com **AVALIAÇÃO REGISTRADA**:

| Escolha                            | Resposta                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| Meio paia.                         | Crítica recebida. O departamento de qualidade reconhece que poderia ter feito melhor. |
| O roteirista perdeu a mão.         | Concordamos que seria razoável cortar algumas reviravoltas na próxima edição.         |
| Quero conversar com o responsável. | Sua reunião com o roteirista foi solicitada. Ele, convenientemente, não existe.       |

Após a escolha, o botão principal passa a ser **Ver o que ganhei de compensação**.

Para permitir avançar sem responder, oferecer a ação discreta **Prefiro nem avaliar**. Ela exibe “Compreensível. Arquivamos essa avaliação sob o título ‘sem comentários’.” e disponibiliza a mesma continuação.

**Composição e imagem**

Mesa de uma editora imaginária, folhas desalinhadas, uma caneta, carimbo de madeira e o peixe de papel sobre a pilha. O parecer e os botões são HTML inseridos no espaço claro. A ilustração pode ficar reduzida no topo da tela. O humor deve vir da interação e do texto, sem excesso de memes ou elementos.

**Interação e microanimação**

- Ao selecionar, a linha escolhida recebe uma pequena marca de caneta.
- O carimbo aparece com escala de 1,1 para 1 e rotação inicial de aproximadamente -6 graus, em 200 ms.
- A resposta aparece suavemente. As outras opções permanecem disponíveis, permitindo mudar de ideia, sem alterar a história seguinte.
- Sem nota numérica, punição ou julgamento. Todas as escolhas são aceitáveis.

**Transição**

Ao avançar, o parecer desliza para o lado, deixando à mostra um envelope azul, que se transforma na tela seguinte. Duração aproximada de 400 ms.

---

### Tela 3 — Uma indicação para o intervalo

**Id:** `movie`

**Propósito:** oferecer uma distração real para o tempo livre no hospital e servir de ponte temática para a parte reflexiva.

**Estado inicial**

> # Sua compensação chegou!
>
> Em nome do departamento de roteiro, oferecemos uma pequena pausa na realidade.

Um envelope ou ingresso ilustrado, com um pequeno peixe de papel preso nele.

Botão: **Abrir a compensação**

**Estado após abrir**

> # Josee, o Tigre e o Peixe
>
> É um filme de anime que eu acho que combina com a mensagem que quero passar aqui. Uma história sobre sonhos, dificuldades e a coragem de continuar.
>
> É uma pena que o link que encontrei só esteja legendado, mas acho que vale o esforço da leitura. É uma daquelas obras que aquecem o coração.
>
> Fica de recomendação para quando você tiver vontade de assistir alguma coisa.

Ações:

- **Abrir o filme** — abrir externamente o link indicado por Dimas: https://www.bilibili.tv/en/video/4793243572376064
- **Continuar a história** — seguir para a próxima tela. Esta continua sendo a ação de avanço da apresentação.

Legenda pequena junto ao link: **Legendado em português · link externo**

Não exigir que ela assista ao filme antes de continuar. Evitar esconder o restante do roteiro atrás de uma tarefa ou fazer contagem de tempo. Não dar spoilers.

**Composição e imagem**

A imagem principal é uma paisagem marítima original em tons de azul, com luz entrando na água, pequenos peixes e um ingresso de papel em primeiro plano. O ingresso revelado contém o nome do filme em texto real.

Se houver um pôster oficial do filme que possa ser utilizado, ele pode ocupar uma área menor em destaque ao lado do texto. A ilustração oceânica já é suficiente caso o material oficial não esteja disponível. Não gerar versões dos personagens do filme, nem copiar cenas da obra. Não incorporar o vídeo ou utilizar a trilha sonora.

**Interação**

O envelope abre com uma animação simples de duas camadas CSS; o ingresso emerge e entra em foco, revelando título, recomendação e ações. Duração de 400–500 ms. Se a pessoa não quiser abrir o envelope, disponibilizar a ação discreta “Ver a recomendação” com o mesmo resultado.

Persistir somente o estado da tela atual, se possível com `sessionStorage`, para que ela possa clicar no link externo e voltar ao presente. Usar link HTML com destino externo e `rel="noopener noreferrer"`; a abertura no navegador do Instagram pode variar.

**Detalhe para implementação**

A página do link foi localizada com o título de versão legendada em PT-BR, mas a página exibe indicação Premium. Não foi confirmada a reprodução no Brasil, a gratuidade, nem a autorização de distribuição do vídeo. Antes de enviar o presente, Dimas deve testar o link no próprio celular. Manter o endereço como configuração em um único lugar para permitir substituição por outra fonte autorizada, se necessário. Não baixar, copiar ou hospedar o filme.

**Transição**

Ao tocar em “Continuar a história”, a imagem oceânica escurece suavemente, o movimento de partículas diminui e surge uma folha de papel. O clima muda aos poucos; não usar um efeito cômico nesse ponto.

---

### Tela 4 — Um capítulo ruim

**Id:** `reflection`

**Propósito:** reconhecer as dificuldades sem reduzí-las a uma piada e apresentar a ideia de que uma fase ruim não define a totalidade da história.

**Texto visível**

> # Falando sério por um instante...
>
> Sei que este ano não foi fácil para você e sua família.
>
> Há coisas que acontecem na vida que não escolheríamos viver. É normal que algumas páginas sejam difíceis até mesmo de lembrar.
>
> Mas espero que, com o tempo, vocês possam olhar para 2026 como uma fase difícil que viveram e que, aos poucos, conseguiram superar. Que esse capítulo não determine como será o restante da história.

Botão: **Virar a página**

**Composição e imagem**

Livro aberto sobre uma mesa próxima à janela. A página antiga apresenta marcas de tinta, pequenas dobras e uma área suavemente amassada. Ao fundo, uma abertura de luz no céu após a chuva. A folha seguinte está ali, parcialmente visível, sob a que está sendo lida.

Não mostrar hospitais, agulhas, lágrimas, fotografias familiares, símbolos de tragédias ou cenas que remetam a acontecimentos concretos que Dimas desconhece.

**Interação**

Apenas fazer a leitura e avançar. Dar espaço à mensagem. Uma pequena animação ambiente de luz passando pela janela pode ocorrer automaticamente, desde que discreta. Não pedir que ela clique para apagar acontecimentos, aceite a mensagem ou indique que superou algo.

**Transição**

A folha é virada da direita para a esquerda. As marcas da página anterior ficam preservadas no livro, sem ser rasgadas nem apagadas. A próxima página se abre sobre o cenário de um farol iluminado. Duração de 500 ms.

---

### Tela 5 — Uma luz durante a caminhada

**Id:** `faith`

**Propósito:** falar sobre Deus e a fé da família sem soar como sermão ou minimizar o sofrimento.

**Texto visível**

> # Que vocês não percam a fé.
>
> Desejo que, mesmo nos momentos em que for difícil compreender o que está acontecendo, você e sua família continuem confiando em Deus.
>
> Que Ele lhes dê força, serenidade e união para, com o tempo e o esforço de vocês, reconstruírem aquilo que as dificuldades deste ano abalaram.
>
> Vocês não precisam ter todas as respostas agora.

Botão: **Continuar**

**Composição e imagem**

Um farol aceso diante de um mar calmo na hora azul. O feixe é quente e ilumina só uma pequena parte do caminho. O céu começa a clarear perto do horizonte. Sem pessoas identificáveis. A imagem sugere direção e esperança, enquanto o texto fala explicitamente de Deus.

**Interação e animação**

A luz do farol acende gradualmente na entrada da tela, usando uma camada de brilho com opacidade de 0,2 a 0,65. A imagem permanece tranquila. Nesta tela não há teste, escolha moral, gamificação da fé ou decisão a ser tomada.

**Transição**

O feixe de luz se dissolve em um brilho de cor marfim. Sob ele aparece o livro fechado de 2026, ao lado de uma nova pilha de papel. Duração de 450 ms.

---

### Tela 6 — Chegaram as páginas de 2027

**Id:** `new-year`

**Propósito:** introduzir a principal metáfora interativa do site e aliviar a pressão associada à virada de ano.

**Texto visível**

> # Chegaram as 365 páginas de 2027.
>
> Uma nova parte da sua história, inteiramente por escrever.
>
> Parece bastante coisa para decidir de uma vez, né?

Ação principal: **Só uma de cada vez, por favor.**

**Composição e imagem**

Vista diagonal de uma mesa de madeira clara, com um livro fechado à esquerda, uma janela com luz da manhã e espaço livre no centro. Sobre esse espaço fica uma pilha interativa de papéis, feita com elementos HTML/CSS, em camadas. O peixe é um pequeno marcador sobre a pilha.

A pilha não deve ser apenas parte da imagem gerada. Ela precisa ficar disponível como elemento animável, com uma pequena etiqueta **365 páginas** e sombras suaves.

**Interação central — guardar o ano inteiro e ficar com o presente**

Ao tocar no botão:

1. O botão desabilita brevemente para evitar múltiplas animações.
2. A pilha recua; oito a doze camadas visuais se agrupam e são guardadas sob a capa de um livro, sem descartar nenhuma página.
3. Uma única folha fica sobre a mesa, aproxima-se e recebe a palavra **Hoje**.
4. Exibir enquanto o estado muda: “Pronto. As outras podem esperar.”
5. A folha se expande para ser a superfície de leitura da próxima tela.

A animação deve durar cerca de 850–1100 ms. Não criar 365 elementos DOM, nem simular física tridimensional. Usar `transform`, `opacity`, pequenas diferenças de atraso e uma pilha de cerca de dez elementos. O número 365 é apenas representado.

Com movimento reduzido, trocar diretamente a pilha por uma folha e abrir a próxima tela após uma dissolução curta.

**Transição**

A própria interação é a passagem de tela. A folha restante se transforma no fundo da tela 7. O efeito é o ponto de maior destaque do site.

Observação: não usar uma data fixa de 1º de janeiro na folha “Hoje”, pois o presente pode ser aberto antes, durante ou depois da virada. O sentido é o de viver o dia presente.

---

### Tela 7 — Hoje é suficiente

**Id:** `today`

**Propósito:** transmitir a mensagem central de que o futuro não precisa ser resolvido de uma vez e dar à pessoa uma pequena escolha sem cobrança.

**Texto visível**

> # Uma página de cada vez.
>
> A gente não sabe o que o amanhã vai trazer. Mas, quando o hoje chega, podemos escolher o que estiver ao nosso alcance.
>
> Você não precisa decidir agora como viver os próximos 365 dias. E, mesmo no dia de hoje, não precisa se cobrar por fazer mais do que consegue.
>
> Há dias para avançar, dias para aprender e dias em que descansar é suficiente.

Abaixo, uma nota menor:

> Se pudesse escolher só uma coisinha para agora, o que seria?

Três botões de texto suave, no mesmo nível de destaque:

| Escolha                      | Mensagem mostrada no próprio papel                                             |
| ---------------------------- | ------------------------------------------------------------------------------ |
| Descansar um pouco           | Então que você consiga um pouquinho de tranquilidade.                          |
| Me distrair com alguma coisa | Que seja um momento leve, do seu jeito. O filme fica como sugestão, se quiser. |
| Não decidir nada agora       | Também está tudo bem. As páginas seguintes podem esperar.                      |

Ação principal: **Ir para a última página**

A ação de avançar está visível desde o início. A escolha é inteiramente opcional. Se ela não selecionar nada, a mensagem principal permanece válida.

**Composição e imagem**

Uma folha ampla em um livro aberto sobre a madeira, iluminada por luz suave da manhã. Um lápis está repousando ao lado (não na mão), e o peixinho de papel está na borda. Reservar grande área de papel para o texto HTML e as escolhas. A cena expressa calma e ausência de urgência.

**Interação**

Ao escolher uma opção, mostrar a mensagem como uma pequena anotação na folha, revelada em 200–300 ms. Usar fonte legível em itálico se quiser sugerir anotação manuscrita; não animar cada letra.

Nenhum texto precisa ser digitado. Não salvar escolha em servidor, montar lista de objetivos ou perguntar quais são os planos dela para 2027. Não dizer que descanso é uma etapa obrigatória para voltar a produzir.

**Transição**

A luz da manhã se espalha pela página enquanto as margens do livro se abrem. Surgem pequenas estrelas de papel e a cena se transforma na página de encerramento. Duração de 450–500 ms.

---

### Tela 8 — A virada, do jeito dela

**Id:** `ending`

**Propósito:** fechar com um gesto pessoal, surpreender uma última vez e permitir que a prima escolha como celebrar o momento, sem precisar estar acordada à meia-noite.

**Texto visível**

> # Feliz 2027!
>
> Vi que você vai passar a virada no hospital e resolvi fazer esse sitezinho para tentar deixar seu dia um pouco mais leve.
>
> Espero de coração que este próximo capítulo seja mais tranquilo para você e sua família.
>
> Que Deus abençoe vocês. Feliz Ano-Novo e melhoras!
>
> — Dimas

Em seguida, uma frase em destaque, como a última linha do livro:

> **O próximo capítulo ainda está por escrever. Por enquanto, basta uma página de cada vez.**

Duas ações equivalentes:

- **Quero uns fogos!**
- **Hoje prefiro sossego.**

Um link discreto: **Ler novamente**

**Composição e imagem**

Livro aberto no parapeito de uma janela, com um horizonte amplo e uma cidade distante. Perto da janela, pequenas decorações feitas de papel, inclusive o marcador em forma de peixe. A paisagem pode ser vista como um novo ano surgindo no horizonte.

A cena começa com céu azul de fim de noite e um brilho dourado no horizonte. Não precisa de fogos na imagem base, pois são adicionados pela interação.

**Interação final**

- Se escolher os fogos, reproduzir de três a cinco explosões pequenas de partículas coloridas, em aproximadamente quatro segundos. Em seguida, elas se dissipam e a paisagem permanece. Oferecer uma ação discreta “Mais uma vez” para repetir.
- Se escolher sossego, mostrar as primeiras luzes da manhã, estrelas desaparecendo e o peixe repousando na borda do livro. Exibir a pequena frase “Que hoje seja um dia tranquilo, dentro do possível.”
- As duas escolhas deixam a mensagem principal disponível. É possível alternar e não há opção mais correta ou recompensadora.

Os fogos são visuais e silenciosos, sem flashes de tela inteira, explosões sonoras ou estímulos repetitivos. A escolha não depende de relógio, data, geolocalização ou permissão do navegador.

Com movimento reduzido, representar fogos por pontos luminosos e estrelas estáticas. “Ler novamente” reinicia o fluxo.

## 5. Mapa de navegação e estados

A navegação é linear com pequenas interações internas. Nenhuma ramificação exige criar um conjunto separado de páginas.

```text
1. CAPA
   └─ Abrir o livro
      ↓
2. AVALIAÇÃO DE 2026
   ├─ Meio paia
   ├─ O roteirista perdeu a mão
   ├─ Quero conversar com o responsável
   └─ Prefiro nem avaliar
      └─ Resposta correspondente → Ver compensação
         ↓
3. COMPENSAÇÃO / FILME
   ├─ Revelar ingresso
   ├─ Abrir filme (link externo; permanece na tela 3 ao retornar)
   └─ Continuar a história
      ↓
4. UM CAPÍTULO RUIM
   └─ Virar a página
      ↓
5. FÉ
   └─ Continuar
      ↓
6. AS 365 PÁGINAS DE 2027
   └─ Guardar as outras → fica uma folha chamada Hoje
      ↓
7. HOJE
   ├─ Descansar / distrair-se / não decidir (opcional)
   └─ Ir para a última página
      ↓
8. FELIZ ANO-NOVO
   ├─ Fogos
   ├─ Sossego
   └─ Ler novamente → 1
```

O botão voltar funciona em todas as telas após a primeira. A pessoa pode rever as interações, inclusive ao retornar a uma tela. Voltar não precisa apagar uma escolha. Ao tocar em “Ler novamente”, reiniciar as escolhas e o progresso.

## 6. Plano de produção das imagens

Todas as ilustrações devem ter coerência entre si. O agente pode utilizar uma ferramenta de geração de imagens disponível, os prompts abaixo e, se a ferramenta permitir, a primeira imagem como referência de composição e paleta para as seguintes.

### Prompt visual base

Adicionar este direcionamento a cada prompt específico:

> Original editorial illustration for an intimate interactive illustrated book, subtle hand-painted gouache and watercolor on matte ivory paper, refined soft grain, warm natural lighting, thoughtful negative space, delicate handmade paper objects, elegant restrained composition, cozy and quietly hopeful, muted deep navy and amber palette, no text, no letters, no typography, no logos, no existing characters, no watermark, portrait-oriented 4:5 composition with safe cropping for mobile web. Keep colors and paper texture consistent across the series.

### Inventário e prompts específicos

| Arquivo              | Tela | Complemento ao prompt base                                                                                                                                                                                                                                             |
| -------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01-cover.webp`      | 1    | A closed antique deep navy cloth-bound book resting on dark wood beside a warm lamp, tiny terracotta origami fish bookmark protruding from the pages, a few paper stars, inviting and gently humorous, book in upper central area, clean lower space.                  |
| `02-editor.webp`     | 2    | A slightly disorganized fictional editorial desk, folded cream manuscript pages, a wooden rubber stamp, pencil, tiny terracotta paper fish among the pages, warm desk light, no legible markings, composition concentrated along upper edge.                           |
| `03-movie.webp`      | 3    | A tranquil blue ocean seen from just below the water surface, sunbeams through gentle ripples, small abstract fish silhouettes, a blank cream cinema ticket and small folded terracotta origami fish as foreground paper collage, dreamy yet warm.                     |
| `04-reflection.webp` | 4    | An open book beside a rain-speckled window, one gently creased page with a small faded ink stain, a clean page just beyond it, distant clouds opening to reveal warm light, quiet non-tragic atmosphere.                                                               |
| `05-faith.webp`      | 5    | A small coastal lighthouse shining a warm amber light over still blue water at predawn, a distant hopeful horizon, tranquil air, restrained cinematic composition, plenty of calm sky and water.                                                                       |
| `06-new-year.webp`   | 6    | A quiet warm wooden desk by a sunrise-lit window, closed navy cloth book on the left, wide empty tabletop in the center and right reserved for animated HTML paper sheets, a few soft shadows, no stack of papers in the central area.                                 |
| `07-today.webp`      | 7    | A simple open ivory notebook on light wood, untouched blank pages, pencil laid to the side, tiny terracotta origami fish bookmark, soft morning light, spacious calm composition.                                                                                      |
| `08-ending.webp`     | 8    | An open book with an origami fish bookmark on a windowsill overlooking a distant peaceful city and broad blue-gold horizon just before sunrise, tiny paper stars and understated celebratory paper decorations, sky free from fireworks for later interactive effects. |

O elemento do marcador de peixe pode ser recortado de uma referência própria ou produzido como um PNG/WebP transparente separado (`paper-fish.webp`). Reaproveitar quando necessário para consistência.

### Uso e otimização

- Exportar imagens em WebP, idealmente 960–1200 px no maior lado para mobile, com 100–220 KB por arquivo, conforme a qualidade obtida.
- Guardar localmente em `public/images/`. Evitar hotlinks aleatórios, dependência de servidor de imagens de terceiros ou recursos que desapareçam antes do envio.
- Não desenhar os títulos, as escolhas, os números, o ingresso com texto ou os carimbos textuais nas imagens. São elementos HTML de interface, e precisam permanecer legíveis no celular.
- As ilustrações podem ocupar uma área superior ou ficar ao lado do texto em telas largas. Não esticar nem escurecer toda a imagem para tentar encaixar conteúdo.
- Alt text descritivo para imagens narrativamente importantes. Imagens puramente decorativas podem ter alt vazio.
- Se não houver ferramenta de imagem disponível no ambiente, deixar as imagens previstas em manifest e criar uma composição temporária com cor, luz, objetos simples de papel e tipografia. O site deve funcionar mesmo na ausência dos arquivos; informar quais artes ainda precisam ser geradas. A intenção final é usar ilustrações completas.

## 7. Implementação técnica

### Stack sugerida

- Se houver um projeto existente, manter as convenções e a stack dele.
- Caso seja um projeto novo, utilizar Vite + React + TypeScript e CSS. A experiência também pode ser feita em TypeScript puro.
- Sem backend, banco de dados, login, formulários, APIs pagas, coleta de dados ou analytics.
- Sem bibliotecas de animação pesadas. CSS transitions/keyframes bastam para quase tudo. Para fogos, usar um canvas 2D pequeno ou partículas CSS.
- Sem áudio obrigatório ou reprodução automática. A experiência foi concebida para ser silenciosa no hospital.

### Estrutura sugerida em React

```text
src/
  App.tsx
  main.tsx
  content/
    story.ts            # texto, escolhas, URL externa, sequência
  components/
    StoryFrame.tsx      # layout, navegação, progresso, foco
    PaperTransition.tsx # transições reutilizáveis
    PaperStack.tsx      # interação central do ano
    PaperFish.tsx       # marcador recorrente
    Fireworks.tsx       # celebração silenciosa opcional
  scenes/
    Cover.tsx
    Review.tsx
    Movie.tsx
    Reflection.tsx
    Faith.tsx
    NewYear.tsx
    Today.tsx
    Ending.tsx
  styles/
    tokens.css
    global.css
    scenes.css
public/
  images/
  fonts/                # se usar fontes locais
  og-image.webp         # recomendado: recorte da capa
```

Não gerar estrutura desnecessária se o projeto já tiver uma arquitetura adequada. A separação importante é entre conteúdo, estado, navegação e efeitos.

### Estado e navegação

Uma única fonte de verdade para o estado atual:

```ts
type SceneId =
  | "cover"
  | "review"
  | "movie"
  | "reflection"
  | "faith"
  | "new-year"
  | "today"
  | "ending";

type StoryState = {
  scene: SceneId;
  reviewChoice: "paia" | "script" | "manager" | "skip" | null;
  movieRevealed: boolean;
  todayChoice: "rest" | "distraction" | "no-decision" | null;
  celebration: "fireworks" | "quiet" | null;
};
```

- Manter o estado de transição (`isTransitioning`) separado das escolhas.
- Usar uma lista constante da ordem das cenas para `next()` e `previous()`. Scene IDs são estáveis.
- É permitido usar uma rota única com estado React. Se desejar restaurar a etapa após uma navegação externa, salvar apenas o progresso e as opções no `sessionStorage`, com tratamento de erros caso armazenamento esteja bloqueado. Não persistir dados sensíveis. Não exigir armazenamento para funcionar.
- Ao iniciar uma nova sessão, abrir na capa. Ao retornar do vídeo dentro da mesma sessão, restaurar a tela do filme.
- Se usar histórico do navegador, manter o comportamento de voltar previsível. Não interceptar o botão voltar do sistema apenas para impedir que a prima saia do site.
- Durante transições, desabilitar brevemente os botões afetados e desbloqueá-los ao finalizar. Uma falha de animação jamais pode impedir a navegação.
- Mudar o foco para o título da nova tela, permitindo leitura por tecnologias assistivas; não anunciar repetidamente todo o conteúdo. Mensagens que surgem após escolhas podem usar `aria-live="polite"`.

### Sistema de transições

Evitar uma animação diferente e complexa para cada clique. Implementar um pequeno conjunto reutilizável:

| Tipo                          | Duração aproximada | Uso                                |
| ----------------------------- | ------------------ | ---------------------------------- |
| Abertura / virada de papel    | 450–550 ms         | 1→2 e 4→5                          |
| Deslizamento leve do envelope | 350–450 ms         | 2→3 e revelação do filme           |
| Dissolução e luz              | 350–500 ms         | 3→4, 5→6 e 7→8                     |
| Pilha → uma folha             | 850–1100 ms        | 6→7                                |
| Anotação ou carimbo           | 200–300 ms         | Escolhas nas telas 2 e 7           |
| Fogos opcionais               | 3–5 segundos       | Tela 8, somente por ação da pessoa |

Usar `transform` e `opacity` como base das animações. Evitar animações incessantes, blur pesado, efeitos de rolagem forçada, filmagens ou 3D. Movimento ambiental deve ser sutil; interromper canvas e efeitos quando a página estiver invisível ou a cena for desmontada.

### Responsividade e compatibilidade

- Mobile-first, validar larguras de 320, 375, 390 e 430 px; desktop de 1280 px ou maior.
- Usar `min-height: 100svh` com fallback de `100vh`, respeitando safe areas em iOS e o espaço de barras dinâmicas do navegador. Permitir altura natural e rolagem quando texto ou teclado ocuparem mais espaço.
- Botões e links devem continuar no fluxo do documento e não ficar cobertos por barras do navegador. Se usar ação sticky, reservar espaço no conteúdo.
- Funcionar com toques comuns. Nenhuma ação depende do hover, de arrastar, de gestos de dois dedos ou de sensores.
- Respeitar `prefers-reduced-motion`; oferecer a mesma experiência com transições curtas.
- Manter o conteúdo legível com zoom e com fontes maiores. Garantir contraste suficiente em textos e indicadores.
- Sem telas que obrigam esperar um cronômetro. Todas as mensagens ficam visíveis até o usuário decidir continuar.
- Imagem da capa carregada com prioridade; pré-carregar a imagem da próxima cena quando a atual estiver pronta. As demais podem ser lazy loaded.
- Fornecer fallback visual para recursos que falhem. Não renderizar área vazia quebrada.

### Hospedagem e link

O build deverá gerar arquivos estáticos prontos para enviar a uma hospedagem gratuita escolhida por Dimas. Em host que sirva a aplicação numa subpasta, usar base compatível (por exemplo, relativa, se adequada ao projeto).

Configurar metadados:

- Título de navegador: `2026,  um capítulo com um fim meio paia`
- Descrição: `Um pequeno presente para começar 2027, uma página de cada vez.`
- Open Graph com imagem da capa e o mesmo título.
- Favicons simples a partir do peixe de papel, caso exista o asset.
- Linguagem do documento `pt-BR`.

Não incluir o nome da destinatária, hospital, condição médica ou dificuldades particulares nos metadados compartilháveis, na URL ou nas imagens. Não é necessário coletar o nome da pessoa. O gesto é pessoal no conteúdo, sem transformar informações privadas em identificação pública.

## 8. Ordem de implementação e escopo

1. Criar a base estática, conteúdo das oito cenas e navegação completa.
2. Fazer o layout mobile, tipografia, paleta e componentes de leitura. Validar primeiro com as artes disponíveis ou temporárias.
3. Implementar avaliação, cartão revelável do filme e escolhas da tela Hoje.
4. Implementar a interação da pilha de 365 páginas, pois ela é o principal efeito narrativo.
5. Adicionar ilustrações originais e transições leves entre telas.
6. Implementar o comportamento dos fogos e do sossego.
7. Testar o fluxo, revisar redação e realizar build para hospedagem.

Se houver pouco tempo, priorizar as oito telas completas, as três interações principais (avaliação, revelar filme, guardar pilha) e uma apresentação visual coesa. A celebração pode ser feita com estrelas e partículas simples. Não ampliar para minigames complexos, autenticação, mural familiar, realidade aumentada ou uma contagem regressiva.

## 9. Checklist de aceite

### Narrativa e conteúdo

- [ ] O início é humorístico, sem ridicularizar a saúde ou as dificuldades familiares.
- [ ] A recomendação é especificamente _Josee, o Tigre e o Peixe_, com o texto e o link fornecidos.
- [ ] O filme pode ser aberto externamente sem interromper permanentemente a apresentação.
- [ ] A passagem do humor para a parte reflexiva acontece de forma natural.
- [ ] A frase de fé em Deus e o desejo de recuperação da família aparecem explicitamente.
- [ ] A fase difícil é reconhecida, sem ser apagada da história e sem garantias de que tudo mudará de imediato.
- [ ] A ideia de escrever o próximo capítulo e viver um dia de cada vez é transmitida no texto e por uma interação visual.
- [ ] A tela Hoje permite não escolher nada e avançar sem cobrança.
- [ ] A assinatura final é Dimas, e a mensagem não finge uma proximidade inexistente.

### Funcionamento e visual

- [ ] Todas as oito telas são acessíveis em sequência, com volta e reinício.
- [ ] Cada escolha na avaliação mostra a resposta apropriada. Pular funciona.
- [ ] O envelope revela a recomendação sem travar.
- [ ] A pilha se reduz a uma folha de forma compreensível, inclusive com movimento reduzido.
- [ ] As três escolhas de Hoje são equivalentes e opcionais.
- [ ] Fogos e sossego são silenciosos, repetíveis e não escondem a mensagem.
- [ ] As telas têm ilustrações com linguagem visual consistente e texto HTML legível.
- [ ] Não há sobreposições, botões cortados ou rolagem horizontal entre 320 e 430 px.
- [ ] O fluxo funciona com animações desativadas, imagens ausentes e armazenamento bloqueado.
- [ ] O site é utilizável por teclado e leitor de tela e abre no navegador de um celular comum.
- [ ] A experiência não exige abrir em um horário específico.
- [ ] Nenhum dado é coletado e nenhuma funcionalidade depende de API paga.
- [ ] O build de produção termina sem erro e pode ser hospedado como site estático.

## 10. Instrução final ao agente implementador

Implemente o site completo com base neste roteiro. Preserve o sentido e o tom do conteúdo. Use criatividade na composição das ilustrações e nas microinterações, dentro do escopo estabelecido. Evite adicionar textos explicativos de interface, páginas genéricas, rankings, metas anuais ou interações que façam a destinatária sentir que tem outra tarefa para cumprir.

Teste todos os caminhos de interação, revise a versão mobile e entregue o build funcionando. Ao concluir, informe brevemente como executar, como publicar, quais arquivos de imagem foram produzidos e se existe algum recurso que ainda precisa ser providenciado ou substituído.

A experiência deve parecer um pequeno livro ilustrado e personalizado, feito para proporcionar um sorriso, oferecer uma boa recomendação e terminar com um momento de esperança e alívio.
