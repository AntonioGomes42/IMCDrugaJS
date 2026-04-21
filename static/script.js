const BASE = location.pathname.replace(/\/[^/]*$/, '/');

function assetPath(file) {
    return BASE + 'static/assets/' + file;
}

function isNumber(s) {
    const n = parseFloat(s.replace(',', '.'));
    return !isNaN(n) && isFinite(n);
}

function calcularIMC() {
    const alturaRaw = document.getElementById('altura_number').value.trim();
    const pesoRaw   = document.getElementById('peso_number').value.trim();

    if (!isNumber(alturaRaw) || !isNumber(pesoRaw)) {
        showResult(
            assetPath('invalido.gif'),
            '"Eu sabia que você era idiota, mas não a nível executivo!"',
            'Por favor, insira dígitos válidos.',
            true
        );
        return;
    }

    const n1 = parseFloat(alturaRaw.replace(',', '.'));
    const n2 = parseFloat(pesoRaw.replace(',', '.'));

    if (n1 <= 0 || n2 <= 0) {
        showResult(
            assetPath('invalido.gif'),
            '"Eu sabia que você era idiota, mas não a nível executivo!"',
            'Por favor, insira dígitos válidos.',
            true
        );
        return;
    }

    const imc = n2 / (n1 * n1);

    if (imc > 0 && imc < 18.5) {
        const val = imc < 1 ? String(imc) : imc.toFixed(2);
        showResult(
            assetPath('magro.gif'),
            '"Quando a fome aperta, a vergonha afrouxa..."',
            'o peso abaixo do ideal! Seu imc é: ' + val + ' .',
            false
        );
    } else if (imc >= 18.5 && imc <= 24.9) {
        showResult(
            assetPath('normal.gif'),
            '"Sou pobre, porém honrado!"',
            'o peso ideal! Seu imc é: ' + imc.toFixed(2) + ' .',
            false
        );
    } else if (imc > 24.9 && imc <= 600) {
        showResult(
            assetPath('gordo.gif'),
            '"Sou um homem de muita barriga senhor sorte."',
            'o peso acima do ideal! Seu imc é: ' + imc.toFixed(2) + ' .',
            false
        );
    } else {
        showResult(
            assetPath('invalido.gif'),
            '"Eu sabia que você era idiota, mas não a nível executivo!"',
            'Por favor, insira dígitos válidos.',
            true
        );
    }
}

function showResult(imagem, frase, resultado, isInvalido) {
    document.getElementById('imagem__madruga').src = imagem;
    document.getElementById('frase__madruga').innerHTML = '<b>' + frase + '</b>';

    const resDiv = document.getElementById('resultado__imc');
    if (isInvalido) {
        resDiv.innerHTML = '<b>' + resultado + '</b>';
    } else {
        resDiv.innerHTML = 'Você está com <b>' + resultado + '</b>';
    }

    document.getElementById('calc-view').style.display = 'none';
    document.getElementById('imc_calc').style.display   = 'block';
}

function voltarCalc() {
    document.getElementById('imc_calc').style.display   = 'none';
    document.getElementById('calc-view').style.display  = 'block';
    document.getElementById('altura_number').value = '';
    document.getElementById('peso_number').value   = '';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && document.getElementById('calc-view').style.display !== 'none') {
        calcularIMC();
    }
});