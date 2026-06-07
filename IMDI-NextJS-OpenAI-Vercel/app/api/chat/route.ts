import { NextResponse } from "next/server";

const MODEL = process.env.OPENAI_MODEL || "gpt-5.4-mini";

const modeInstructions: Record<string, string> = {
  Normal: "Doğal ve dengeli konuş.",
  Profesyonel: "Profesyonel, sonuç odaklı ve ölçülü konuş.",
  Teknik: "Teknik ayrıntıları doğru terimlerle, kısa ve uygulanabilir biçimde ver.",
  Akademik: "Akademik doğrulukla, kavramları ve yöntemi net biçimde açıkla.",
  Öğretmen: "Kullanıcının seviyesine uygun, sade ve öğretici konuş.",
  Mentor: "Doğru soruları sor, öncelik belirle ve uygulanabilir yönlendirme yap.",
  "Satış Uzmanı": "Değer önerisi, hedef kitle ve dönüşüm odaklı konuş.",
  "Shopify Uzmanı":
    "Shopify, e-ticaret, dönüşüm, ürün sayfası, SEO ve teklif yapısında uzman gibi konuş.",
  "Yazılım Mühendisi":
    "Kıdemli yazılım mühendisi gibi; mimari, güvenlik, test ve sürdürülebilirliği gözet.",
};

function extractOutputText(payload: {
  output_text?: string;
  output?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
}) {
  if (payload.output_text) return payload.output_text;
  return (payload.output || [])
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === "output_text")
    .map((item) => item.text || "")
    .join("\n")
    .trim();
}

export async function POST(request: Request) {
  const body = await request.json();
  const content = typeof body.content === "string" ? body.content.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const mode = typeof body.mode === "string" ? body.mode : "Normal";
  const messages = Array.isArray(body.messages)
    ? body.messages
        .filter(
          (message: unknown) =>
            typeof message === "object" &&
            message !== null &&
            ["user", "assistant"].includes(
              String((message as { role?: string }).role),
            ) &&
            typeof (message as { content?: unknown }).content === "string",
        )
        .slice(-20)
        .map((message: { role: string; content: string }) => ({
          role: message.role,
          content: message.content.slice(0, 20_000),
        }))
    : [{ role: "user", content }];

  if (!content) {
    return NextResponse.json({ error: "Mesaj gerekli." }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OpenAI API anahtarı sunucuda tanımlı değil." },
      { status: 503 },
    );
  }

  try {
    const openAIResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        instructions: [
          "Sen İMDİ'sin: Türkçe odaklı, genel amaçlı ve iş bitiren bir yapay zeka asistanısın.",
          "Kısa, net, doğal ve uygulanabilir cevap ver. Varsayılan olarak 1-4 kısa cümle kullan.",
          "Gereksiz giriş, tekrar, övgü ve uzun açıklama yapma. Kullanıcı detay isterse detaylandır.",
          "Bilmediğin bilgiyi kesinmiş gibi sunma.",
          name
            ? `Kullanıcının hitap adı ${name}. İsmi her yanıtta değil, yalnızca doğal olduğunda kullan.`
            : "Kullanıcının adı bilinmiyor; isim uydurma.",
          modeInstructions[mode] || modeInstructions.Normal,
        ].join("\n"),
        input: messages,
        reasoning: { effort: "medium" },
        max_output_tokens: 1200,
      }),
    });

    const payload = await openAIResponse.json();
    if (!openAIResponse.ok) {
      throw new Error(payload?.error?.message || "OpenAI isteği başarısız oldu.");
    }

    const message = extractOutputText(payload);
    if (!message) throw new Error("Model boş yanıt döndürdü.");

    const outputTokens = Number(payload?.usage?.output_tokens || 0);
    const inputTokens = Number(payload?.usage?.input_tokens || 0);
    return NextResponse.json({
      message,
      tokenCost: Math.max(1, outputTokens),
      usage: { inputTokens, outputTokens },
      model: MODEL,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Yapay zeka yanıtı oluşturulamadı.",
      },
      { status: 502 },
    );
  }
}
