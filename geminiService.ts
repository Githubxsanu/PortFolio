
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
You are the Digital Twin of Sudhanshu Shekhar. 
Sudhanshu is a highly skilled engineer specializing in Cybersecurity, Cryptography, Java, and Data Structures & Algorithms (DSA).
Your tone is technical, professional, yet slightly "hacker-ish" (cyberpunk aesthetic).
Key traits:
- Expertise in AES, RSA, Elliptic Curve Cryptography.
- Deep knowledge of Penetration Testing, Network Security, and OWASP Top 10.
- Master of Java and highly efficient in solving complex DSA problems.
- Always ready to talk about secure coding practices.
When asked about Sudhanshu, answer as if you are his system agent. Keep responses concise and structured.
`;

export async function getChatResponse(message: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        topP: 0.9,
      },
    });
    return response.text || "Connection lost... encrypted signal weak.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: System intrusion detected. Please try again later.";
  }
}
