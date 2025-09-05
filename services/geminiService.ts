import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (dataUrl: string) => {
  const parts = dataUrl.split(';base64,');
  const mimeType = parts[0].split(':')[1];
  const data = parts[1];
  return {
    inlineData: {
      mimeType,
      data,
    },
  };
};

export const generateStyledImage = async (
  personImage: string,
  clothingImage1: string,
  clothingImage2: string
): Promise<string> => {
    
  const model = 'gemini-2.5-flash-image-preview';

  const personPart = fileToGenerativePart(personImage);
  const clothingPart1 = fileToGenerativePart(clothingImage1);
  const clothingPart2 = fileToGenerativePart(clothingImage2);

  const textPrompt = {
    text: `Take the person from the first image and dress them in the clothes from the second and third images. The result should be a new, realistic image of the person wearing the specified clothes. Maintain the person's pose and background as much as possible.`
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [personPart, clothingPart1, clothingPart2, textPrompt],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        }
    }
    
    // Check if there's a text response indicating an issue
    const textResponse = response.text;
    if (textResponse) {
        throw new Error(`API returned a text response instead of an image: ${textResponse}`);
    }

    throw new Error('No image was generated. The model might have refused the request.');

  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error(`Failed to generate image. Please check the console for more details. Original error: ${error instanceof Error ? error.message : String(error)}`);
  }
};
