
// CONFIGURAÇÕES DO FIREBASE

const firebaseConfig = {
    apiKey: "AIzaSyCjPARKrtDg9Q-Mx3zM_a705fjsmGrdRu4",
    authDomain: "luminachat-7aeec.firebaseapp.com",
    projectId: "luminachat-7aeec",
    storageBucket: "luminachat-7aeec.firebasestorage.app",
    messagingSenderId: "539692019866",
    appId: "1:539692019866:web:91676281ec96c0a8446f23"
};

const chaveRecaptcha = "6LfmSkIuAAAAAHtQKoI1k9SDooqK_UyqRnunv_ei";

let conversa;
let carregado = false;

// CRIAR O BOTÃO FLUTUANTE

const botao = document.createElement("button");

botao.id = "lumina-abrir";
botao.type = "button";
botao.textContent = "💬 Fale com a gente";
botao.setAttribute("aria-expanded", "false");

document.body.appendChild(botao);

// ABRIR O CHAT

botao.addEventListener("click", async () => {

    if (!carregado) {

        botao.disabled = true;

        try {

            const resposta = await fetch(
                new URL("./chat.html", import.meta.url)
            );

            if (!resposta.ok) {
                throw new Error("Não foi possível carregar o chat.");
            }

            const html = await resposta.text();

            document.body.insertAdjacentHTML("beforeend", html);

            configurarChat();

            carregado = true;

        } catch (erro) {

            console.error(erro);
            alert("Não foi possível abrir o atendimento.");

            return;

        } finally {

            botao.disabled = false;

        }
    }

    const janela = document.getElementById("lumina-chat");

    janela.hidden = !janela.hidden;

    botao.setAttribute("aria-expanded", String(!janela.hidden));

    if (!janela.hidden) {
        document.getElementById("lumina-pergunta").focus();
    }

});

// INICIALIZAR FIREBASE E GEMINI

async function iniciarIA() {

    const { initializeApp } = await import(
        "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"
    );

    const {
    initializeAppCheck,
    ReCaptchaEnterpriseProvider,
    getToken
    } = await import(
        "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js"
    );

    const {
        getAI,
        getGenerativeModel,
        GoogleAIBackend
    } = await import(
        "https://www.gstatic.com/firebasejs/13.4.0/firebase-ai.js"
    );

    const app = initializeApp(firebaseConfig);

    const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(chaveRecaptcha),
    isTokenAutoRefreshEnabled: true
});

// TESTAR A VALIDAÇÃO DO APP CHECK

try {
    await getToken(appCheck, true);
    console.log("App Check validado com sucesso!");
} catch (erro) {
    console.error("Falha na validação do App Check:", erro);
    throw erro;
}

    const ai = getAI(app, {
        backend: new GoogleAIBackend()
    });

    const modelo = getGenerativeModel(ai, {

        model: "gemini-3.8-flash",

        systemInstruction: `
            Você é a lumina Assistente, assistente virtual
            da loja demonstrativa Lumina Presentes.

            Seja simpática, educada e acolhedora.

            Responda sempre em português do Brasil.

            Ajude os clientes a escolher perfumes,
            cosméticos, maquiagens e presentes.

            Faça perguntas para entender as preferências
            e o orçamento do cliente.

            Utilize respostas curtas e claras.

            Não invente preços, produtos disponíveis,
            promoções ou informações de estoque.

            Caso não tenha uma informação, diga que
            não possui essa informação.

            Não solicite dados pessoais, senhas,
            documentos ou dados bancários.

            Não afirme que realizou pedidos ou pagamentos.
        `,

        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024
        }

    });

    return modelo.startChat();

}

// CONFIGURAR A INTERFACE

function configurarChat() {

    const janela = document.getElementById("lumina-chat");
    const fechar = document.getElementById("lumina-fechar");
    const formulario = document.getElementById("lumina-formulario");
    const campo = document.getElementById("lumina-pergunta");
    const enviar = document.getElementById("lumina-enviar");

    fechar.addEventListener("click", () => {

        janela.hidden = true;
        botao.setAttribute("aria-expanded", "false");
        botao.focus();

    });

    formulario.addEventListener("submit", async (evento) => {

        evento.preventDefault();

        const pergunta = campo.value.trim();

        if (!pergunta || enviar.disabled) return;

        adicionarMensagem(pergunta, "cliente");

        campo.value = "";
        enviar.disabled = true;
        campo.disabled = true;

        const carregando = adicionarMensagem(
            "Digitando...",
            "assistente"
        );

        try {

            if (!conversa) {
                conversa = await iniciarIA();
            }

            const resultado = await conversa.sendMessage(pergunta);

            const resposta = resultado.response.text();

            carregando.textContent = resposta ||
                "Não consegui gerar uma resposta.";

        } catch (erro) {

            console.error("Erro na lumina Assistente:", erro);

            carregando.textContent =
                "Desculpe! Não consegui responder agora. " +
                "Tente novamente em alguns instantes.";

        } finally {

            enviar.disabled = false;
            campo.disabled = false;

            const mensagens =
                document.getElementById("lumina-mensagens");

            mensagens.scrollTop = mensagens.scrollHeight;

            if (!janela.hidden) campo.focus();

        }

    });

}

// ADICIONAR MENSAGENS NA TELA

function adicionarMensagem(texto, tipo) {

    const mensagens =
        document.getElementById("lumina-mensagens");

    const mensagem = document.createElement("div");

    mensagem.className = `lumina-mensagem ${tipo}`;
    mensagem.textContent = texto;

    mensagens.appendChild(mensagem);

    mensagens.scrollTop = mensagens.scrollHeight;

    return mensagem;

}
