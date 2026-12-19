# Registro de testes — 18/12/2026

Revisão técnica assistida por IA. Os scripts foram executados no Node.js com DOM e localStorage simulados; esses testes verificam a lógica das funções, não substituem um navegador. A tentativa de iniciar o Playwright nesta revisão falhou porque o executável Chromium não estava instalado. Não se atribuem os resultados aos estudantes.

| Caso | Esperado | Observado | Correção ou dúvida |
|---|---|---|---|
| Abrir/recarregar | Fundo areia, texto escuro 18px, seletor inicial | CSS e HTML contêm os valores iniciais; aparência no navegador não observada | Conferir no Live Server |
| Duas opções | Verde e azul alteram apenas o mural | Simulação confirmou os valores no alvo | Verificar resultado visual |
| Destaque | Texto #633315 e 24px, fundo mantido | Simulação confirmou cor, tamanho e manutenção do fundo azul | Conferir estilo computado real |
| Restaurar | Fundo #f5e6cc, texto #302c25, 18px, seletor inicial | Simulação confirmou os quatro valores | Conferir visualmente |
| Cor após restaurar | Seletor continua funcionando | Simulação confirmou alteração para terracota clara | Nenhuma falha lógica observada |
| Teclado | Tab, setas, Enter/Espaço e foco visível | Não observado; CSS contém :focus-visible | Testar no navegador |
| Console | Sem erros durante uso | Scripts passaram node --check e testes simulados; console real não observado | Abrir F12 e verificar |
| 1280px | Menu e cartões legíveis | Não observado | Ajustar janela a 1280px e conferir |
| 390px | Menu e cartões utilizáveis sem cortes | Não observado | Ajustar janela a 390px e conferir |
| Cadastro | Título e descrição obrigatórios; registro salvo | Simulação rejeitou campos vazios e salvou um registro | Conferir formulário real |
| Recarga | Contribuição permanece | Nova execução do script com armazenamento simulado preservou registro | Testar localStorage real |
| Imagem | Arquivo acima de 500 KB rejeitado; válido aparece | Simulação rejeitou arquivo de 600000 bytes; upload real não observado | Testar arquivo PNG/JPEG/WebP |
| Edição | Registro alterado aparece no acervo | Simulação alterou título e manteve um registro | Conferir interface |
| Pesquisa | Termo existente mostra item; inexistente mostra zero | Simulação confirmou 1 e 0 registros | Conferir interface |
| Exclusão | Confirmação remove registro | Simulação com confirmação positiva removeu registro do armazenamento | Testar confirmação e cancelamento real |
| Imagens externas | Imagem indisponível usa SVG local | Alternativas locais configuradas; carregamento real não observado | Conferir com internet e sem conexão |

Os resultados pessoais e visuais ainda devem ser anotados pelo grupo após execução.

Verificação estática desta revisão: caminhos locais, alternativas de imagens, IDs, labels, textos alternativos, seletores JS e regiões semânticas conferidos. Os três scripts passaram na validação de sintaxe.
