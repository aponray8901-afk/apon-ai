import express from "express";

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/Apon_AI.html");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};
    const key = process.env.GROQ_API_KEY;

    if (!key) {
      return res.status(500).json({ error: "Server API key is not configured" });
    }

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const messages = [
      {
        role: "system",
        content: "You are Apon AI, a helpful assistant created by Apon. Reply naturally and clearly. Use Bengali when the user writes in Bengali. Be accurate, respectful, and safe."
      }
    ];

    if (Array.isArray(history)) {
      for (const item of history.slice(-16)) {
        if (!item || typeof item.text !== "string") continue;
        const role = item.role === "user" ? "user" : "assistant";
        messages.push({
          role,
          content: item.text.slice(0, 5000)
        });
      }
    }

    if (
      messages[messages.length - 1].role !== "user" ||
      messages[messages.length - 1].content !== message
    ) {
      messages.push({ role: "user", content: message.slice(0, 5000) });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${key}`
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
          messages,
          temperature: 0.7,
          max_completion_tokens: 1200
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(502).json({ error: "AI provider request failed" });
    }

    const reply = data.choices?.[0]?.message?.content?.trim();
    return res.json({
      reply: reply || "দুঃখিত, এবার উত্তর তৈরি করা যায়নি।"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Apon AI server listening on ${port}`);
});
