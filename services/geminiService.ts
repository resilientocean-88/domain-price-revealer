
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PropertyResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const revealPrice = async (query: string): Promise<PropertyResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemPrompt = `
    You are a real estate price analysis expert. Your task is to reveal the "hidden" search price guide or expected price range for a property listing on domain.com.au.
    
    Australian real estate portals often hide the price (e.g., "Contact Agent" or "Auction"), but the search engine metadata usually contains a specific price range used for filtering results.
    
    Input: ${query}
    
    Instructions:
    1. Use Google Search to find the listing if a URL is provided, or find the property details if an address is provided.
    2. Look for cached search results, historical sales, or "sold" sections that might reveal what the search filter price range was set to.
    3. Analyze the property size, features, and location to cross-reference the price if a direct "search guide" isn't found.
    4. Return a structured response.
    
    If the input is a Domain.com.au URL, specifically look for the "Price Guide" used in the site's metadata or meta tags which are indexed by search engines.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: `Identify the price range for this listing: ${query}` }] }
      ],
      config: {
        systemInstruction: systemPrompt,
        tools: [{ googleSearch: {} }],
        temperature: 0.1,
      },
    });

    const text = response.text || "Could not retrieve detailed information.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sourceUrls = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || "Search Result",
        uri: chunk.web?.uri || ""
      }));

    // Extract basic property features using a second quick reasoning pass if needed, 
    // or just parse from the text. For this app, we'll parse the AI's explanation.
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      address: query.includes('http') ? "Listing URL" : query,
      revealedPrice: extractPrice(text),
      description: text,
      sourceUrls,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to reveal price. Please check your query and try again.");
  }
};

const extractPrice = (text: string): string => {
  // Simple regex to find price-like patterns (e.g., $1,200,000 - $1,300,000)
  const priceRegex = /(\$\d{1,3}(,\d{3})*(\s*-\s*\$\d{1,3}(,\d{3})*)?)/;
  const match = text.match(priceRegex);
  return match ? match[0] : "Price range not explicitly found";
};
