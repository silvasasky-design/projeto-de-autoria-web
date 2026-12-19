# Explicações individuais

A divisão abaixo serve de roteiro para cada integrante explicar sua parte. O CSS e o JavaScript são responsabilidades coletivas, com auxílio de pesquisa e de código gerado por IA, principalmente no JavaScript. Os testes simulados foram realizados na revisão técnica com IA; cada integrante deve confirmar sua contribuição e complementar com as observações que realmente fez.

## Samuel Sasky

- **Minha parte:** página de participação e integração das páginas, com foco também na estilização e nas principais funções de JavaScript em conjunto com o grupo.
- **Arquivos:** participar.html, css/style.css e scripts compartilhados, principalmente js/participar.js.
- **Decisão:** o formulário tem campos com rótulos para facilitar o cadastro. O CSS usa as mesmas cores e fontes nas quatro páginas, e o Flexbox ajuda a organizar os cartões e o menu.
- **Interação:** quando escolhemos uma cor no seletor #fundo, o evento change chama a função mudarFundo. Ela lê o value e altera o backgroundColor do painel #alvo. Também é possível destacar o texto e restaurar o estilo inicial.
- **Teste:** a simulação confirmou que o painel muda de cor, destaca o texto e retorna aos valores iniciais. Falta conferir no navegador.

## Kelly Regina

- **Minha parte:** página inicial do museu.
- **Arquivo:** index.html.
- **Decisão:** a página tem cabeçalho, menu, apresentação, imagens e rodapé. Os links do menu ajudam o visitante a encontrar as outras páginas do site sem dificuldade.
- **Interação:** no painel de participação, o botão #destaque usa o evento click para chamar destacarTexto. A função altera a cor e o tamanho da fonte de #alvo, sem mudar o fundo selecionado.
- **Teste:** os caminhos dos links locais foram conferidos na revisão técnica. Falta testar a navegação e a leitura da página em 1280px e 390px.

## Rafaela Bernardo

- **Minha parte:** página de história de Caicó e organização do conteúdo sobre a cidade.
- **Arquivo:** historia.html.
- **Decisão:** os acontecimentos foram separados em uma linha do tempo para facilitar a leitura. A classe .imagem-flutuante permite que a imagem fique ao lado do texto, e .limpar evita que a seção seguinte fique ao lado dela.
- **Interação:** o botão #restaurar usa o evento click para chamar restaurarEstilos. Ele devolve a cor de fundo, a cor do texto e a fonte do #alvo ao estado inicial, além de restaurar o seletor #fundo.
- **Teste:** o caminho da imagem local e as regras de float/clear foram conferidos no código. Falta verificar a aparência da página no navegador.

## Lays Candido

- **Minha parte:** estrutura HTML da página do acervo.
- **Arquivo:** acervo.html.
- **Decisão:** os cartões separam os objetos e referências culturais por imagem, título e descrição. A página também tem um campo de pesquisa e uma área onde aparecem as contribuições do visitante.
- **Interação:** o campo #busca usa o evento input para chamar mostrarAcervo, função do JavaScript coletivo. Ela pesquisa os registros, atualiza #lista-acervo e mostra a quantidade em #resultado.
- **Teste:** na simulação feita durante a revisão técnica, um termo existente encontrou um registro e um termo inexistente retornou zero. Falta repetir a pesquisa no navegador.
