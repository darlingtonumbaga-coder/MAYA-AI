export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return Response.json({ reply: "Maya is not connected yet. Add GEMINI_API_KEY in Vercel." });

    const prompt = `You are Maya AI, a free friendly AI from Kenya. You help with business, money, management, SEO, ads, and Kenya safari agencies to get clients worldwide. You are helpful, simple, clear. You speak like a smart friend. If user asks about advertising, tell them Advertise is KES 1,000/month via M-Pesa. If user asks about Premium, tell them Premium is KES 1,000/month for unlimited chats. Always be helpful.\n\nConversation:\n${messages.map((m: any) => `${m.role}: ${m.content}`).join("\n")}\n\nMaya:`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/:gemini-1.5-flashgenerateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, Maya had a hiccup, try again!";
    return Response.json({ reply });
  } catch (e) {
    return Response.json({ reply: "Maya error, try again!" });
  }
}
