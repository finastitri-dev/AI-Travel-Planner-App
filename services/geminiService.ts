import { GoogleGenAI, Type } from "@google/genai";
import { TravelItinerary } from "../types";

const apiKey = process.env.API_KEY;

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateItinerary = async (
  destination: string,
  days: number,
  interests: string
): Promise<TravelItinerary> => {
  const modelId = "gemini-2.5-flash"; // Using Flash for speed and efficiency

  const prompt = `
    Create a detailed, day-by-day travel itinerary for a trip to ${destination} for ${days} days.
    The user's interests are: ${interests}.
    
    The response must be in strict JSON format.
    Include specific details for each activity:
    - Place Name
    - A short description (1 sentence)
    - Time Slot (e.g., "10:00 - 12:00")
    - Opening/Closing Hours (e.g., "09:00 AM - 06:00 PM")
    - Estimated Cost in local currency (e.g., "¥2000" or "USD 20" or "Free")
    
    Ensure the itinerary is logical geographically (group nearby places).
    Identify the local currency code (e.g., JPY, USD, EUR) used.
  `;

  // Define the schema for structured output
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      tripTitle: { type: Type.STRING, description: "A catchy title for the trip" },
      destination: { type: Type.STRING },
      totalDays: { type: Type.INTEGER },
      currency: { type: Type.STRING, description: "The local currency symbol or code" },
      dailyItineraries: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            dayNumber: { type: Type.INTEGER },
            theme: { type: Type.STRING, description: "Main theme of the day" },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  placeName: { type: Type.STRING },
                  description: { type: Type.STRING },
                  timeSlot: { type: Type.STRING },
                  openingHours: { type: Type.STRING },
                  estimatedCost: { type: Type.STRING },
                },
                required: ["placeName", "description", "timeSlot", "openingHours", "estimatedCost"],
              },
            },
          },
          required: ["dayNumber", "theme", "activities"],
        },
      },
    },
    required: ["tripTitle", "destination", "totalDays", "currency", "dailyItineraries"],
  };

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, // Creativity balanced with structure
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from AI.");
    }

    // Parse JSON safely
    const data = JSON.parse(text) as TravelItinerary;
    return data;

  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate itinerary. Please try again.");
  }
};
