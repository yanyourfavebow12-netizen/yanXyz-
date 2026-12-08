import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY belum dipasang di Vercel." });
  }

  try {
    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
      return res.status(400).json({ error: "Riwayat pesan tidak valid." });
    }

    const history = messages.map((m) => {
      if (
        !m ||
        !["user", "assistant"].includes(m.role) ||
        typeof m.content !== "string" ||
        !m.content.trim()
      ) {
        throw new Error("Format pesan tidak valid.");
      }

      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.slice(0, 4000) }]
      };
    });

    if (history[history.length - 1].role !== "user") {
      return res.status(400).json({ error: "Pesan terakhir harus dari pengguna." });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      contents: history,
      config: {
        systemInstruction: [
          "Kamu adalah yanXyz AI, asisten AI yang ramah, cerdas, natural, dan informatif.",
          "Gunakan bahasa yang sama dengan pengguna. Utamakan bahasa Indonesia jika pengguna memakai bahasa Indonesia.",
          "Jawab dengan jelas dan tidak bertele-tele. Untuk coding, berikan contoh kode yang benar.",
          "Jangan mengarang fakta jika tidak mengetahui jawabannya."
        ].join(" "),
        maxOutputTokens: 2048
      }
    });

    return res.status(200).json({
      reply: response.text || "Gemini tidak memberikan jawaban."
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(500).json({
      error: "Terjadi kesalahan saat memproses pesan. Periksa konfigurasi Gemini API."
    });
  }
}
