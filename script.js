// Variáveis do jogo
let blocosDeTerra = 0;
const blocoElemento = document.getElementById('bloco-de-terra');
const contadorElemento = document.getElementById('contador-terra');
const TEMPO_QUEBRA_MS = 100; // Tempo em milissegundos para o bloco "quebrar" e reaparecer

/**
 * Função principal para minerar o bloco de terra.
 */
function minerarBloco() {
    // 1. Aumenta a contagem de recursos
    blocosDeTerra++;
    contadorElemento.textContent = blocosDeTerra;

    // 2. Adiciona o efeito visual de "quebra"
    blocoElemento.classList.add('quebrado');

    // 3. Remove o efeito de "quebra" após um curto período de tempo
    // (Simula o bloco sendo quebrado e um novo aparecendo)
    setTimeout(() => {
        blocoElemento.classList.remove('quebrado');
    }, TEMPO_QUEBRA_MS);
    
    // Você pode expandir isso para:
    // - Adicionar pontuação/recursos diferentes.
    // - Criar um inventário.
    // - Fazer o bloco desaparecer e reaparecer com uma chance de "drop" diferente.
}

// Inicializa o contador (opcional, mas bom para garantir)
contadorElemento.textContent = blocosDeTerra;
