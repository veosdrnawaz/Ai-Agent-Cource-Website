import { GoogleGenAI, Modality, Type, GenerateContentResponse } from "@google/genai";
import { Character, StorySetting, PakistaniCity, ExampleType } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume it's set in the environment.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

// Helper function to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};

export const generateStoryFromPrompt = async (
  topic: string,
  characters: Character[],
  setting: StorySetting,
  city: PakistaniCity,
  exampleType: ExampleType
): Promise<string> => {
  const model = 'gemini-2.5-pro'; // Using Pro for complex creative writing
  const selectedCharacters = characters.join(', ');

  const geminiPrompt = `
    Create a Pakistani-style educational story for teaching "${topic}".

    MANDATORY STYLE:
    - Language: 70% Roman Urdu, 30% English (for technical terms).
    - Tone: Conversational, friendly, relatable for Pakistani students.
    - Characters: Must include ${selectedCharacters}.
    - Setting: ${setting} in ${city}, Pakistan.
    - Emojis: Add 8-12 relevant emojis liberally throughout the story.
    - Length: Around 300-400 words.
    - Real-life Example: Must include a Pakistani real-life example related to ${exampleType}.

    STORY STRUCTURE (Strictly follow this):
    1.  **Friendly Opening:** Start with "Perfect! 😄", "Chalo friends! 🚀", "Suno suno! 👂", or something similar.
    2.  **Story Section:** Write the main story with a title "📖 Story:". Introduce the scene and characters. Use dialogue in Roman Urdu. Explain the technical concept through the story.
    3.  **Pakistani Example:** Add a section with title "💡 Pakistani Example:" that relates the concept to a local service or scenario (like Daraz, Careem, Foodpanda, or a local business).
    4.  **Summary Table:** Create a simple markdown table with a title "## 🎯 Simple Summary".
    5.  **Key Takeaways:** End with a section titled "🔑 Key Takeaways:" with 3 bullet points, each with an emoji.

    CHARACTER PROFILES to guide you:
    - Toqeer: Theoretical, explains concepts. "Main sirf samjha sakta hoon..."
    - Lubna: Practical, takes action, problem-solver. "Main kaam poora karti hoon!"
    - Ahmad: Strategic planner, leader, thinks big picture. "Pehle plan banate hain..."
    - Miss Fatima: A teacher who facilitates discussion.
    - Uncle Javaid: A shop owner, representing small businesses.

    Now, generate the story.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: geminiPrompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating story:", error);
    return "Oops! AI story generator thora busy hai. Please try again later.";
  }
};

export const generateCoverImage = async (
  title: string,
  setting: StorySetting
): Promise<string> => {
  const model = 'imagen-4.0-generate-001';
  
  const stylePreset = "vibrant illustration, flat design, modern, cheerful, Pakistani cultural elements";
  const prompt = `A cover image for an educational lecture titled "${title}". The scene is a ${setting} in Pakistan. The style should be a ${stylePreset}. Do not include any text in the image.`;

  try {
    const response = await ai.models.generateImages({
      model,
      prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: '4:3',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64Image = response.generatedImages[0].image.imageBytes;
      return `data:image/png;base64,${base64Image}`;
    }
    return '';
  } catch (error) {
    console.error("Error generating image:", error);
    return '';
  }
};

export const editImageWithPrompt = async (
  imageFile: File,
  prompt: string
): Promise<string> => {
  const model = 'gemini-2.5-flash-image';
  
  try {
    const base64Data = await fileToBase64(imageFile);
    const mimeType = imageFile.type;

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType } },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image was generated.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};

export const analyzeImageWithPrompt = async (
  imageFile: File,
  prompt: string
): Promise<string> => {
  const model = 'gemini-2.5-flash';

  try {
    const base64Data = await fileToBase64(imageFile);
    const mimeType = imageFile.type;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };
    
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, textPart] }
    });
    
    return response.text;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};

export const performGroundedSearch = async (prompt: string): Promise<{ text: string; sources: any[] }> => {
  const model = 'gemini-2.5-flash';
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return { text: response.text, sources };
  } catch (error) {
    console.error("Error with grounded search:", error);
    throw error;
  }
};

export const runGeneralTask = async (prompt: string): Promise<string> => {
    // Use flash for speed
    const model = 'gemini-2.5-flash-lite';
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error with general task:", error);
        throw error;
    }
};