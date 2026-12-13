// Apon AI secure backend starter (Node.js 20+)
// Keep GEMINI_API_KEY in the hosting provider's secret/environment settings.
// Never put the key in Apon_AI.html or inside the APK.
import express from "express";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }
    const key = process.env.GEMINI_API_KEY;
    if (!key) return res.status(500).json({ error: "Server API key is not configured" });

    // Convert recent chat turns to Gemini contents.
    const contents = [];
    for (const item of Array.isArray(history) ? history.slice(-16) : []) {
      if (!item || typeof item.text !== "string") continue;
      contents.push({
        role: item.role === "user" ? "user" : "model",
        parts: [{ text: item.text.slice(0, 5000) }]
      });
    }
    // Avoid duplicating the latest message if it is already in history.
    if (!contents.length || contents[contents.length - 1].role !== "user" ||
        contents[contents.length - 1].parts[0].text !== message) {
      contents.push({ role: "user", parts: [{ text: message.slice(0, 5000) }] });
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "তোমার নাম Apon AI। তোমার নির্মাতা Apon। বাংলাসহ ব্যবহারকারীর ভাষায় বন্ধুসুলভ, পরিষ্কার ও নিরাপদভাবে উত্তর দাও।" }]
          },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
        })
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({ error: "AI provider request failed" });
    }
    const reply = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    return res.json({ reply: reply || "দুঃখিত, এবার উত্তর তৈরি করা যায়নি।" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Apon AI server listening on ${port}`));
