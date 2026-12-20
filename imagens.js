// Mantém as imagens escolhidas e exibe uma ilustração local se a URL falhar.
const imagensExternas = document.querySelectorAll('img[data-fallback]');

function usarAlternativa(evento) {
    const imagem = evento.currentTarget;
    imagem.removeEventListener('error', usarAlternativa);
    imagem.src = imagem.dataset.fallback;
}

for (const imagem of imagensExternas) {
    imagem.addEventListener('error', usarAlternativa);
    if (imagem.complete && imagem.naturalWidth === 0) {
        usarAlternativa({ currentTarget: imagem });
    }
}
