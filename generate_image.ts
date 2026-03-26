import { GoogleGenAI } from "@google/genai";
import fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generate() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: 'A highly detailed, realistic photograph of a striking green tree python snake, dark background, cinematic lighting with subtle cyan and orange neon rim lights.',
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        fs.writeFileSync('public/snake.png', Buffer.from(base64Data, 'base64'));
        console.log('Image saved to public/snake.png');
      }
    }
  } catch (e) {
    console.error(e);
  }
}
generate();
