let expressao = '';
const visor = document.getElementById('resultado');

function adicionarNumero(num) {
    // Evita ter dois pontos no mesmo número
    const partes = expressao.split(/[\+\-\*\/]/);
    const ultimoNumero = partes[partes.length - 1];
    if (num === '.' && ultimoNumero.includes('.')) return;

    expressao += num;
    atualizarTela();
}

function adicionarOperacao(op) {
    if (expressao === '') return;
    
    const ultimoCaractere = expressao.slice(-1);
    
    // Se o último caractere já for uma operação, substitui pela nova
    if ('+-*/'.includes(ultimoCaractere)) {
        expressao = expressao.slice(0, -1);
    }
    
    expressao += op;
    atualizarTela();
}

function calcular() {
    if (expressao === '') return;

    try {
        // eval realiza o cálculo da string
        let resultado = eval(expressao);

        // Se o resultado for decimal, limita a 4 casas decimais para não quebrar o layout
        if (!Number.isInteger(resultado)) {
            resultado = parseFloat(resultado.toFixed(4));
        }

        expressao = resultado.toString();
        atualizarTela();
    } catch (error) {
        visor.value = 'Erro';
        expressao = '';
    }
}

function limpar() {
    expressao = '';
    atualizarTela();
}

function atualizarTela() {
    visor.value = expressao;
}