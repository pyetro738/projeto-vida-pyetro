const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba-conteudo");

const tempoLancamento = new Date("2026-05-22T00:00:00");
const tempos = [tempoLancamento, tempoLancamento, tempoLancamento, tempoLancamento];

function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;
    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    if (tempoFinal > 0) {
        return [dias, horas, minutos, segundos];
    } else {
        return null;
    }
}

function atualizaCronometro() {
    for (let i = 0; i < tempos.length; i++) {
        const tempo = calculaTempo(tempos[i]);
        const contador = document.getElementById(`dias${i}`).closest('.contador');
        const mensagem = document.getElementById(`mensagem-lancamento${i}`);

        if (tempo) {
            document.getElementById(`dias${i}`).textContent = tempo[0];
            document.getElementById(`horas${i}`).textContent = tempo[1];
            document.getElementById(`min${i}`).textContent = tempo[2];
            document.getElementById(`seg${i}`).textContent = tempo[3];
            contador.style.display = 'flex';
            mensagem.style.display = 'none';
        } else {
            contador.style.display = 'none';
            mensagem.style.display = 'block';
        }
    }
}

function comecaCronometro() {
    atualizaCronometro();
    setInterval(atualizaCronometro, 1000);
}

for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function() {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            abas[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        abas[i].classList.add("ativo");
    }
}

comecaCronometro();
