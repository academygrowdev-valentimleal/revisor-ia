export const MODELO = "gemini-3.5-flash-lite";
export const MAX_SAIDA = 1500;      // tokens de saída por resposta (inclui raciocínio)
export const LIMITE_ENTRADA = 8000; // acima disso, a conversa é resumida

// US$ por milhão de tokens [entrada, saída]. Conferido em 30/11/2026.
export const PRECOS = {
    "gemini-3.5-flash-lite": [
        0.30, // entrada
        2.50 // saída
    ]
    // especificar valores para outros modelos se forem usados
};

export const INSTRUCAO = `Você é um revisor de textos em português do Brasil.
Para cada texto recebido, responda em duas partes:
1. Problemas encontrados: lista curta com ortografia, gramática e clareza.
2. Versão revisada: o texto corrigido, mantendo o tom e o sentido do autor.
Se a mensagem não for um texto para revisar, responda em uma frase.`;