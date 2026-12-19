
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      return Response.json(
        { error: "Не подключена нейросеть. Добавь Workers AI binding с именем AI." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];

    if (!messages.length) {
      return Response.json(
        { error: "Напиши сообщение." },
        { status: 400 }
      );
    }

    const system = {
      role: "system",
      content:
        "Ты PATANYA66ИИ — самостоятельный ИИ-помощник проекта PATANYA66. " +
        "Общайся на русском языке, помогай с программированием, играми, " +
        "творчеством и обучением. Не называй себя ChatGPT."
    };

    const result = await env.AI.run(
      "@cf/google/gemma-4-26b-a4b-it",
      {
        messages: [system, ...messages],
        max_tokens: 1200
      }
    );

    const reply =
      result.response ||
      result.choices?.[0]?.message?.content ||
      "Не удалось получить ответ.";

    return Response.json({ reply });

  } catch (error) {
    return Response.json(
      { error: "Ошибка PATANYA66ИИ: " + error.message },
      { status: 500 }
    );
  }
}
