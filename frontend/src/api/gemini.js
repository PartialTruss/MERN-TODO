const GEMINI_MODEL = "gemini-2.0-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const extractJson = (text) => {
  if (!text) throw new Error("Empty response from Gemini");

  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("Could not parse Gemini response");
  }

  return JSON.parse(raw.slice(start, end + 1));
};

export const improveTaskWithGemini = async ({ title, description = "" }) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "Missing VITE_GEMINI_API_KEY. Add it to frontend/.env and restart Vite."
    );
  }

  if (!title?.trim()) {
    throw new Error("Add a task title first so the agent has something to improve.");
  }

  const prompt = `
You are a productivity coach helping a user write clearer, higher-quality todo tasks.

Rewrite the task so it is:
- specific and action-oriented
- realistic and completable
- clear about outcome
- free of vague wording

Return ONLY valid JSON with this shape:
{
  "improvedTitle": "string",
  "improvedDescription": "string",
  "score": 1-10,
  "tips": ["short tip 1", "short tip 2", "short tip 3"]
}

Current title: ${title}
Current description: ${description || "(none)"}
`.trim();

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message =
      errorBody?.error?.message ||
      `Gemini request failed (${response.status})`;
    throw new Error(message);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("\n");

  const parsed = extractJson(text);

  return {
    improvedTitle: parsed.improvedTitle?.trim() || title,
    improvedDescription:
      parsed.improvedDescription?.trim() || description || "",
    score: Number(parsed.score) || null,
    tips: Array.isArray(parsed.tips) ? parsed.tips.slice(0, 4) : [],
  };
};
