import { GoogleGenAI } from "@google/genai";
import { ExtractionResult, GroundingMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractContactsFromUrl = async (url: string): Promise<ExtractionResult> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      I need you to act as a contact extraction tool.
      Target URL/Entity: ${url}

      Your goal is to find ALL public contact details associated with this URL or the organization it represents.
      Use Google Search to verify the current contact information.
      
      Please extract the following if available:
      1. Email Addresses
      2. Phone Numbers
      3. Physical Addresses / Headquarters
      4. Social Media Profiles (LinkedIn, Twitter/X, Facebook, Instagram, etc.)
      5. Support Page Links

      Format the output as a clean, readable Markdown summary. 
      Use bullet points. 
      Do NOT include long generic descriptions of the company, just the contact data.
      If a specific type of contact info is not found, omit that section or say "Not found".
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: responseMimeType is NOT allowed when using googleSearch
      },
    });

    const text = response.text || "No information extracted.";
    
    // Extract sources from grounding metadata
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata as GroundingMetadata | undefined;
    const rawChunks = groundingMetadata?.groundingChunks || [];
    
    const sources = rawChunks
      .map(chunk => ({
        uri: chunk.web?.uri || "",
        title: chunk.web?.title || "Source"
      }))
      .filter(source => source.uri !== "");

    return {
      rawText: text,
      sources: sources
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to extract contacts. Please check the URL and try again.");
  }
};