
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedStrategy } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder check. In a real environment, the key would be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. The app will not function correctly without a valid API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const strategySchema = {
  type: Type.OBJECT,
  properties: {
    socialMediaStrategy: {
      type: Type.ARRAY,
      description: "A list of social media post ideas tailored to the target audience.",
      items: {
        type: Type.OBJECT,
        properties: {
          platform: {
            type: Type.STRING,
            description: "The social media platform (e.g., 'LinkedIn', 'Instagram', 'X').",
            enum: ['LinkedIn', 'Instagram', 'X', 'Other'],
          },
          postIdea: {
            type: Type.STRING,
            description: "A concrete, actionable post idea.",
          },
        },
        required: ["platform", "postIdea"],
      },
    },
    emailOutreach: {
      type: Type.ARRAY,
      description: "A list of email outreach templates.",
      items: {
        type: Type.OBJECT,
        properties: {
          subject: {
            type: Type.STRING,
            description: "A compelling email subject line.",
          },
          body: {
            type: Type.STRING,
            description: "The full body of the email template. Use placeholders like [Company Name] and [Contact Name].",
          },
        },
        required: ["subject", "body"],
      },
    },
    portfolioTips: {
      type: Type.ARRAY,
      description: "A list of tips on how to showcase a portfolio to this specific target audience.",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ["socialMediaStrategy", "emailOutreach", "portfolioTips"],
};

export const generateStrategy = async (targetAudience: string, niche: string): Promise<GeneratedStrategy> => {
  const prompt = `
    As an expert in client acquisition for creative professionals, generate a detailed strategy for a graphic designer.
    My design niche is: "${niche}".
    The target audience I want to reach is: "${targetAudience}".

    Provide a comprehensive plan including:
    1.  Social Media Strategy: 3 distinct and creative post ideas for platforms like LinkedIn and Instagram.
    2.  Email Outreach: 2 professional yet engaging cold email templates.
    3.  Portfolio Showcase: 3 actionable tips on how to best present my portfolio to attract this specific audience.

    Structure the output according to the provided JSON schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: strategySchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    return parsedJson as GeneratedStrategy;

  } catch (error) {
    console.error("Error generating strategy:", error);
    throw new Error("Failed to generate strategy from AI. Please check your API key and try again.");
  }
};
