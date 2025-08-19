// Get API key from environment variable
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

export class GeminiService {
  private static readonly API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${GEMINI_API_KEY}`;

  static async generatePersona(role: string): Promise<string> {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
      throw new Error("Please add your Gemini API key to the .env file as REACT_APP_GEMINI_API_KEY");
    }

    const prompt = `Create a professional AI persona prompt for a "${role}". The prompt should be a single sentence starting with "You are a..." and should include key skills and responsibilities for this role.`;

    const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
    const payload = { contents: chatHistory };

    // Retry logic
    for (let i = 0; i < 3; i++) {
      try {
        const response = await fetch(this.API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`API call failed with status: ${response.status}`);
        }

        const result = await response.json();
        
        if (result.candidates && result.candidates[0] && result.candidates[0].content) {
          return result.candidates[0].content.parts[0].text;
        } else {
          throw new Error('Invalid response format from Gemini API');
        }
      } catch (error) {
        if (i === 2) throw error; // Last attempt failed
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }

    throw new Error('Failed to generate persona after 3 attempts');
  }
}
