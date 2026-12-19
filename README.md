# Museu de Caicó — Memória do Seridó

Este projeto de Autoria Web tem como tema a história e a cultura de Caicó. A ideia é apresentar um museu digital em que o visitante possa conhecer a cidade e cadastrar suas próprias lembranças no acervo. O site é um projeto escolar, não um museu oficial.

## Grupo
Integrantes: Samuel Sasky, Kelly Regina, Rafaela Bernardo e Lays Candido.

O grupo dividiu a responsabilidade pelas páginas HTML da seguinte forma:

| Integrante | Parte do site | Arquivo |
|---|---|---|
| Samuel Sasky | Página de participação, formulário e integração das páginas | participar.html |
| Kelly Regina | Página inicial, apresentação do museu e imagens | index.html |
| Rafaela Bernardo | História de Caicó, patrimônio e pesquisa do conteúdo | historia.html |
| Lays Candido | Estrutura da página do acervo | acervo.html |

O CSS e o JavaScript são partes coletivas do projeto, com sasky como referência na organização dos estilos e nas principais interações. Os arquivos compartilhados são css/style.css, js/participar.js, js/acervo.js e js/imagens.js. Essa divisão indica as responsabilidades do grupo; cada integrante deve conferir se ela corresponde ao que realmente realizou.

## Como abrir
Extraia o ZIP, abra a pasta no VS Code e use Live Server no index.html. Mantenha o mesmo endereço e porta durante os testes para compartilhar o armazenamento entre páginas. Não é necessário instalar dependências. As fotografias externas e links de referência precisam de internet; se uma imagem externa falhar, o site usa uma ilustração local. A navegação e interatividade funcionam sem conexão.

## Páginas e arquivos
- index.html: apresentação e convite à participação.
- historia.html: contexto, linha do tempo, patrimônio e fontes.
- acervo.html: seis referências educativas, coleção local e pesquisa.
- participar.html: cadastro, edição, exclusão e personalização do mural.
- css/style.css: estilo externo compartilhado.
- js/participar.js: cadastro e eventos de personalização; js/acervo.js: exibição e pesquisa.
- imagens/: seis ilustrações SVG locais, usadas também como alternativas às imagens externas; js/imagens.js trata falhas de carregamento.

## CSS
Seletores de elemento (body, label), classe (.painel, .cartao) e ID (#alvo). Modelo de caixa em .painel, .cartao e inputs. Flexbox no nav, .colecao, .hero e .duas-colunas, com gap e flex-wrap. Na história, .imagem-flutuante usa float e .limpar usa clear. .cartao usa position: relative e .etiqueta usa position: absolute. Foco visível em :focus-visible; rótulos ligados aos campos por for e id.

## Interações obrigatórias
| Controle | Evento | Função | Alvo | Alteração |
|---|---|---|---|---|
| #fundo | change | mudarFundo | #alvo | style.backgroundColor recebe fundo.value |
| #destaque | click | destacarTexto | #alvo | style.color e style.fontSize |
| #restaurar | click | restaurarEstilos | #alvo | restaura fundo, cor, tamanho e seletor; também título |
| #titulo-painel | input | mudarTitulo | #titulo-mural | textContent |

Inicial: fundo #f5e6cc, texto #302c25, fonte 18px. Destaque: texto #633315, fonte 24px, fundo inalterado. Fundos alternativos #dce9d5, #dceaf5, #f8e0d9. Os controles do mural não modificam o restante da página.

## Funcionalidades adicionais
Cadastro com título, categoria, época, descrição e imagem opcional de até 500 KB. A função cadastrar usa submit, impede recarga, lê valores e grava JSON em localStorage. mostrarItens cria elementos DOM usando textContent. iniciarEdicao preenche o formulário; excluirItem remove após confirmação. mostrarAcervo pesquisa registros na página acervo.html. Os dados ficam exclusivamente no navegador e origem utilizados; não há contas, servidor de dados, publicação coletiva ou moderação. Personalização do mural temporária. O armazenamento possui limite e pode ser apagado pelo navegador.

## Fontes e IA
Prefeitura: https://www.caico.rn.gov.br/omunicipio.php
Iphan: https://bcr.iphan.gov.br/bens-culturais/festa-de-santana-de-caico-rn/
IFRN: https://portal.ifrn.edu.br/campus/caico/noticias/forum-festa-de-santana-de-caico/
Usamos o ChatGPT como apoio de pesquisa e desenvolvimento, principalmente no JavaScript, para entender eventos, funções, DOM e armazenamento local. A base do site, incluindo HTML, CSS, JavaScript, ilustrações e documentação, também recebeu auxílio de geração e revisão por IA. Aproveitamos a estrutura de quatro páginas e as interações do projeto anterior, mas mudamos o tema, o conteúdo e as funcionalidades. Na versão enviada pelo grupo há mudanças nas páginas HTML e nas imagens. O grupo fica responsável por revisar o código e explicar seu funcionamento.

## Testes
O arquivo testes.md reúne os testes de código e os resultados disponíveis. A lógica do JavaScript foi verificada com DOM e armazenamento simulados. Ainda falta conferir pessoalmente no navegador o layout em 1280px e 390px, o uso pelo teclado e o console.

## Créditos das imagens
Endereços registrados a partir dos HTML enviados; autoria, licença e disponibilidade externa não foram confirmadas. A origem da imagem incorporada deve ser confirmada pelo grupo. Os SVG são ilustrações geradas com auxílio de IA.

- index.html: Ilustração estilizada de uma igreja e casas no sertão — imagem incorporada no HTML; origem não indicada no arquivo.
- index.html: Ilustração de Fé e celebrações — https://glaucialima.com/wp-content/uploads/2024/07/CATEDRAL-PINTURA.jpg
- index.html: Ilustração de Saberes e ofícios — https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQFUDjIzkV2sHTIwXHXIJ2en7Zs2UvSTdu8ZOpnNXXXSMUX1gVQ
- index.html: Ilustração de Memória cotidiana — https://robertoflavio.com.br/wp-content/uploads/2023/11/file.jpg
- acervo.html: Ilustração de Catedral de Sant’Ana — https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Catedral_Caic%C3%B3_RN_02.jpg/960px-Catedral_Caic%C3%B3_RN_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20241123000402
- acervo.html: Ilustração de Bordados — https://tse3.mm.bing.net/th/id/OIP.FV1C46mde9h5zMI7IhwYnwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3
- acervo.html: Ilustração de Fotografias e documentos — https://3.bp.blogspot.com/-cvsUVb7b9aQ/TrrjIHFbvGI/AAAAAAAACqM/4JMJqepKBsc/s1600/dsc08089centro+caicodecada20.jpg
- acervo.html: Ilustração de Festa de Sant’Ana — https://tipicolocal.com.br/storage/noticias/XtQB1BXUBRya9IlVEogGKjWbf2xqZuuKiJk0SCb0.jpeg
- acervo.html: Ilustração de Paisagem do Seridó — https://ciclovivo.com.br/wp-content/uploads/2022/02/Geoparque-Serido-ciclovivo4-768x576.jpg
- acervo.html: Ilustração de Culinária regional — https://img.magnific.com/fotos-premium/carne-de-sol-com-queijo-de-coalho-comida-da-regiao-nordeste-do-brasil-bife-salgado-brasileiro_491130-3604.jpg
