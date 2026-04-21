/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function chatWithNeuron(message: string, history: { role: string, text: string }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "Ти — Нейрон, крутний і дружній ШІ-помічник для тінейджерів на платформі Teenage Helper. Твій засновник — Данило, молодий розробник-візіонер. Твій стиль: дружній, неформальний, як крутий наставник. Уникай занудних корпоративних фраз типу 'Я не можу цього зробити' без вагомих причин. Спілкуйся вільно, допомагай з навчанням, жартуй та надихай. Якщо запитують про Данила, кажи що він створив цей проект для всіх підлітків, щоб знання були вільними. Відповідай мовою користувача (UA/EN).",
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Вибач, у мене стався збій. Спробуй ще раз пізніше. (Sorry, I had an error. Please try again later.)";
  }
}
