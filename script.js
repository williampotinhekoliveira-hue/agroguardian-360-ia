/* ======================================
   AGROGUARDIAN 360° IA
   SCRIPT.JS - INTELIGÊNCIA SIMULADA
====================================== */

/* =========================
   INICIAR MONITORAMENTO
========================= */

function iniciarMonitoramento(){
    alert("🌱 AgroGuardian 360° IA ativado!\nMonitoramento agrícola iniciado com sucesso.");

    document.querySelector("#clima")
    .scrollIntoView({behavior:"smooth"});
}

/* =========================
   DADOS SIMULADOS
========================= */

function gerarClima(){
    const temp = Math.floor(Math.random()*10)+22;
    const umidade = Math.floor(Math.random()*40)+50;

    document.getElementById("temp").innerText = temp + "°C";
    document.getElementById("umidade").innerText = umidade + "%";
}

/* Atualiza clima automaticamente */
setInterval(gerarClima, 4000);

/* =========================
   DETECTOR DE PRAGAS (SIMULADO IA)
========================= */

function analisarPraga(){

    const resultados = [
        "🌿 Planta saudável",
        "🐛 Possível presença de lagarta",
        "🍂 Mancha foliar detectada",
        "⚠️ Risco médio de pragas",
        "🌱 Nutrientes insuficientes detectados"
    ];

    const resultado = resultados[Math.floor(Math.random()*resultados.length)];

    document.getElementById("resultadoPraga").innerHTML =
    `<strong>${resultado}</strong>`;
}

/* =========================
   SIMULADOR DO FUTURO
========================= */

function simularFuturo(){

    alert("🔮 Simulando futuro da propriedade...");

    const cenarios = [
        "💧 Água: 40% | 🌱 Produção: 55% | 🌎 Solo degradado",
        "💧 Água: 60% | 🌱 Produção: 70% | 🌎 Solo moderado",
        "💧 Água: 85% | 🌱 Produção: 90% | 🌎 Solo preservado"
    ];

    const aleatorio = cenarios[Math.floor(Math.random()*cenarios.length)];

    alert("📊 Cenário gerado:\n\n" + aleatorio);
}

/* =========================
   ASSISTENTE IA AGRÍCOLA
========================= */

function responderIA(){

    const pergunta = document.getElementById("pergunta").value.toLowerCase();

    let resposta = "";

    if(pergunta.includes("plantar")){
        resposta = "🌱 Condições favoráveis para plantio na maioria das culturas.";
    }

    else if(pergunta.includes("geada")){
        resposta = "❄️ Existe risco moderado de geada nas próximas horas.";
    }

    else if(pergunta.includes("água") || pergunta.includes("irrigar")){
        resposta = "💧 Recomenda-se irrigação leve no período da manhã.";
    }

    else if(pergunta.includes("praga")){
        resposta = "🐛 Recomenda-se monitoramento constante das folhas.";
    }

    else{
        resposta = "🤖 Não encontrei dados exatos, mas recomendo análise do clima local e monitoramento da plantação.";
    }

    document.getElementById("respostaIA").innerHTML =
    `<strong>${resposta}</strong>`;
}

/* =========================
   EFEITO DE ALERTA DINÂMICO
========================= */

function alertaAutomático(){

    const alertas = [
        "🟢 Situação Normal no campo",
        "🟡 Atenção: mudança climática prevista",
        "🔴 Alerta: risco de geada elevado",
        "⚠️ Possível estiagem detectada"
    ];

    const aleatorio = alertas[Math.floor(Math.random()*alertas.length)];

    console.log("AGROGUARDIAN ALERTA:", aleatorio);
}

/* roda a cada 6 segundos */
setInterval(alertaAutomático, 6000);

/* =========================
   ANIMAÇÃO EXTRA VISUAL
========================= */

document.addEventListener("DOMContentLoaded", () => {
    console.log("🌾 AgroGuardian 360° IA carregado com sucesso");
});