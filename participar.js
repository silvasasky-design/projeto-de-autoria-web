// Cadastro e edição de contribuições locais.
const chave = 'museu-caico-acervo-v1';
const formulario = document.querySelector('#form-acervo');
const nome = document.querySelector('#nome');
const categoria = document.querySelector('#categoria');
const epoca = document.querySelector('#epoca');
const descricao = document.querySelector('#descricao');
const foto = document.querySelector('#foto');
const lista = document.querySelector('#minhas-contribuicoes');
const mensagem = document.querySelector('#mensagem');
const salvar = document.querySelector('#salvar');
const cancelar = document.querySelector('#cancelar');
const tituloForm = document.querySelector('#titulo-form');
let editando = null;
let itens = [];
let armazenamentoDisponivel = true;

try {
    itens = JSON.parse(localStorage.getItem(chave) || '[]');
    if (!Array.isArray(itens)) throw new Error('Formato inválido');
} catch (erro) {
    itens = [];
    armazenamentoDisponivel = false;
    mensagem.textContent = 'Não foi possível ler o acervo local. Use o Live Server e confira o armazenamento.';
}

function gravar(novosItens) {
    if (!armazenamentoDisponivel) {
        mensagem.textContent = 'Armazenamento indisponível.';
        return false;
    }
    try {
        localStorage.setItem(chave, JSON.stringify(novosItens));
        itens = novosItens;
        return true;
    } catch (erro) {
        mensagem.textContent = 'Não foi possível salvar. Verifique o espaço do navegador ou use uma imagem menor.';
        return false;
    }
}

function criarTexto(tag, texto) {
    const elemento = document.createElement(tag);
    elemento.textContent = texto;
    return elemento;
}

function mostrarItens() {
    lista.replaceChildren();

    if (itens.length === 0) {
        lista.append(criarTexto('p', 'Nenhuma contribuição cadastrada.'));
    }
    for (const item of itens) {
        const artigo = document.createElement('article');
        artigo.className = 'registro';
        artigo.append(criarTexto('h3', item.nome));
        artigo.append(criarTexto('p', item.categoria + ' · ' + (item.epoca || 'Época não informada')));
        artigo.append(criarTexto('p', item.descricao));
        if (item.foto) {
            const imagem = document.createElement('img');
            imagem.src = item.foto;
            imagem.alt = 'Imagem da contribuição: ' + item.nome;
            artigo.append(imagem);
        }
        const editar = criarTexto('button', 'Editar');
        editar.addEventListener('click', function () {
            iniciarEdicao(item.id);
        });
        const excluir = criarTexto('button', 'Excluir');
        excluir.className = 'secundario';
        excluir.addEventListener('click', function () {
            excluirItem(item.id);
        });
        artigo.append(editar, excluir);
        lista.append(artigo);
    }
}

function iniciarEdicao(id) {
    const item = itens.find(function (registro) { return registro.id === id; });
    if (!item) return;
    editando = id;
    nome.value = item.nome;
    categoria.value = item.categoria;
    epoca.value = item.epoca;
    descricao.value = item.descricao;
    foto.value = '';
    tituloForm.textContent = 'Editar contribuição';
    salvar.textContent = 'Salvar alterações';
    cancelar.hidden = false;
    mensagem.textContent = 'Edite os campos. Sem nova imagem, a anterior será mantida.';
    nome.focus();
}

function limparFormulario() {
    formulario.reset();
    editando = null;
    tituloForm.textContent = 'Adicionar ao acervo';
    salvar.textContent = 'Adicionar contribuição';
    cancelar.hidden = true;
}

function excluirItem(id) {
    if (!confirm('Excluir esta contribuição do acervo local?')) return;
    const restantes = itens.filter(function (item) { return item.id !== id; });
    if (gravar(restantes)) {
        if (editando === id) limparFormulario();
        mostrarItens();
        mensagem.textContent = 'Contribuição excluída.';
    }
}

function lerImagem(arquivo) {
    return new Promise(function (resolve, reject) {
        const leitor = new FileReader();
        leitor.addEventListener('load', function () { resolve(leitor.result); });
        leitor.addEventListener('error', reject);
        leitor.readAsDataURL(arquivo);
    });
}

async function cadastrar(evento) {
    evento.preventDefault();
    if (!nome.value.trim() || !descricao.value.trim()) {
        mensagem.textContent = 'Preencha o título e a descrição.';
        return;
    }
    const arquivo = foto.files[0];
    if (arquivo && (!['image/jpeg', 'image/png', 'image/webp'].includes(arquivo.type) || arquivo.size > 500 * 1024)) {
        mensagem.textContent = 'Escolha uma imagem PNG, JPEG ou WebP de até 500 KB.';
        return;
    }
    const idAtual = editando;
    const anterior = itens.find(function (item) { return item.id === idAtual; });
    const item = {
        id: idAtual || (Date.now().toString(36) + Math.random().toString(36).slice(2)),
        nome: nome.value.trim(),
        categoria: categoria.value,
        epoca: epoca.value.trim(),
        descricao: descricao.value.trim(),
        foto: anterior ? anterior.foto : ''
    };
    salvar.disabled = true;
    try {
        if (arquivo) item.foto = await lerImagem(arquivo);
        const novos = idAtual ? itens.map(function (registro) { return registro.id === idAtual ? item : registro; }) : [...itens, item];
        if (gravar(novos)) {
            limparFormulario();
            mostrarItens();
            mensagem.textContent = idAtual ? 'Alterações salvas.' : 'Contribuição adicionada ao acervo!';
        }
    } catch (erro) {
        mensagem.textContent = 'Não foi possível ler a imagem.';
    } finally {
        salvar.disabled = false;
    }
}
formulario.addEventListener('submit', cadastrar);
cancelar.addEventListener('click', function () {
    limparFormulario();
    mensagem.textContent = 'Edição cancelada.';
});
mostrarItens();

// Interações obrigatórias: somente o painel é estilizado.
const alvo = document.querySelector('#alvo');
const fundo = document.querySelector('#fundo');
const destaque = document.querySelector('#destaque');
const restaurar = document.querySelector('#restaurar');
const tituloPainel = document.querySelector('#titulo-painel');
const tituloMural = document.querySelector('#titulo-mural');
const estado = document.querySelector('#estado');

function mudarFundo() {
    alvo.style.backgroundColor = fundo.value;
    estado.textContent = 'Fundo alterado.';
}
function destacarTexto() {
    alvo.style.color = '#633315';
    alvo.style.fontSize = '24px';
    estado.textContent = 'Texto destacado.';
}
function mudarTitulo() {
    tituloMural.textContent = tituloPainel.value.trim() || 'Memórias de Caicó';
}
function restaurarEstilos() {
    alvo.style.backgroundColor = '#f5e6cc';
    alvo.style.color = '#302c25';
    alvo.style.fontSize = '18px';
    fundo.value = '#f5e6cc';
    tituloPainel.value = '';
    mudarTitulo();
    estado.textContent = 'Painel restaurado.';
}
fundo.addEventListener('change', mudarFundo);
destaque.addEventListener('click', destacarTexto);
restaurar.addEventListener('click', restaurarEstilos);
tituloPainel.addEventListener('input', mudarTitulo);
