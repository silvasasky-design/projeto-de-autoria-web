const busca = document.querySelector('#busca');
const lista = document.querySelector('#lista-acervo');
const resultado = document.querySelector('#resultado');
let itens = [];
let erroLeitura = false;
try {
    itens = JSON.parse(localStorage.getItem('museu-caico-acervo-v1') || '[]');
    if (!Array.isArray(itens)) throw new Error('Formato inválido');
} catch (erro) {
    erroLeitura = true;
    itens = [];
}
function criarTexto(tag, texto) {
    const elemento = document.createElement(tag);
    elemento.textContent = texto;
    return elemento;
}
function mostrarAcervo() {
    lista.replaceChildren();
    if (erroLeitura) {
        resultado.textContent = 'Não foi possível ler o acervo local.';
        return;
    }
    const termo = busca.value.trim().toLowerCase();
    let total = 0;
    for (const item of itens) {
        const texto = (item.nome + ' ' + item.categoria + ' ' + item.descricao + ' ' + item.epoca).toLowerCase();
        if (!texto.includes(termo)) continue;
        const cartao = document.createElement('article');
        cartao.className = 'texto-cartao registro';
        if (item.foto) {
            const imagem = document.createElement('img');
            imagem.src = item.foto;
            imagem.alt = 'Imagem da contribuição: ' + item.nome;
            cartao.append(imagem);
        }
        cartao.append(criarTexto('h3', item.nome));
        cartao.append(criarTexto('p', item.categoria + ' · ' + (item.epoca || 'Época não informada')));
        cartao.append(criarTexto('p', item.descricao));
        lista.append(cartao);
        total++;
    }
    resultado.textContent = total + ' contribuição(ões) encontrada(s).';
}
busca.addEventListener('input', mostrarAcervo);
mostrarAcervo();
