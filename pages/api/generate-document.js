import { OpenAI } from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { type, data, instructions } = req.body;
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [{
        role: "user",
        content: `Genera un documento profesional del tipo: ${type}.
        Datos: ${JSON.stringify(data)}
        Instrucciones adicionales: ${instructions}`
      }]
    });

    res.status(200).json({ document: completion.choices[0].message.content });
  } catch (e):
    res.status(500).json({ error: e.message });
}
