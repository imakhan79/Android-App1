
import { GoogleGenAI, Type } from "@google/genai";
import { Activity } from '../types';

// Always use the process.env.API_KEY directly as a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async analyzeApkMetadata(apkName: string): Promise<Activity[]> {
    const prompt = `Analyze this simulated Android APK: "${apkName}". 
    Identify 5-8 typical Android activities/fragments.
    For each, decide if it contains "risky" components like: gestures, lazy-loaded lists, popups, or context-aware screens.
    Return the result as JSON matching the Activity interface.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                isFragment: { type: Type.BOOLEAN },
                components: { type: Type.ARRAY, items: { type: Type.STRING } },
                risky: { type: Type.BOOLEAN },
                type: { 
                    type: Type.STRING, 
                    description: 'One of: gesture, lazy-list, popup, context-aware, standard' 
                },
                // Added missing discovery property to the schema
                discovery: {
                    type: Type.STRING,
                    description: 'One of: static, dynamic'
                }
              },
              required: ['id', 'name', 'isFragment', 'components', 'risky', 'type', 'discovery']
            }
          }
        }
      });

      // Extract text using the .text property as per guidelines
      const text = response.text || '[]';
      return JSON.parse(text.trim());
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      // Fallback data: Added missing discovery property
      return [
        { id: 'act_1', name: 'MainActivity', isFragment: false, components: ['Button', 'Drawer'], risky: false, type: 'standard', discovery: 'static' },
        { id: 'act_2', name: 'UserFeedFragment', isFragment: true, components: ['RecyclerView', 'SwipeRefresh'], risky: true, type: 'lazy-list', discovery: 'static' },
        { id: 'act_3', name: 'PaymentDialog', isFragment: false, components: ['Input', 'PinEntry'], risky: true, type: 'popup', discovery: 'static' }
      ] as Activity[];
    }
  },

  async getTestingAdvice(findings: any): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Given these Android GUI testing findings: ${JSON.stringify(findings)}, 
      provide 3 concise strategic recommendations for improving coverage and fault detection using RL and GA prioritization.`
    });
    // Use .text property to get the string output
    return response.text || "Continue standard exploration with default weights.";
  }
};
