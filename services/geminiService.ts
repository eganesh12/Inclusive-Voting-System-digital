
import { GoogleGenAI, Modality } from "@google/genai";

// Audio state management to prevent "double voice"
let currentAudioSource: AudioBufferSourceNode | null = null;
let sharedAudioContext: AudioContext | null = null;

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/**
 * Generates and plays audio for a given text in a target language.
 */
export const speakText = async (text: string, lang: string = 'en'): Promise<void> => {
  const apiKey = process.env.API_KEY;
  if (!text || !apiKey) return;
  
  if (currentAudioSource) {
    try {
      currentAudioSource.stop();
    } catch (e) {}
    currentAudioSource = null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const systemPrompt = `You are an official election guide for the Government of India. Speak clearly and sweetly in native "${lang}". Text: ${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: systemPrompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return;

    if (!sharedAudioContext) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      sharedAudioContext = new AudioContextClass({ sampleRate: 24000 });
    }

    if (sharedAudioContext.state === 'suspended') {
      await sharedAudioContext.resume();
    }

    const audioData = decodeBase64(base64Audio);
    const dataInt16 = new Int16Array(audioData.buffer);
    const buffer = sharedAudioContext.createBuffer(1, dataInt16.length, 24000);
    const channelData = buffer.getChannelData(0);
    
    for (let i = 0; i < dataInt16.length; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }

    const source = sharedAudioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(sharedAudioContext.destination);
    
    currentAudioSource = source;
    source.onended = () => {
      if (currentAudioSource === source) currentAudioSource = null;
    };
    
    source.start();
  } catch (error) {
    console.error("Speech generation failed:", error);
  }
};

/**
 * Translates a text string with high contextual accuracy for election/voting.
 */
export const simplifyAndTranslate = async (text: string, targetLangName: string, simplify: boolean): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!text || !apiKey) return text;
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    let prompt = `You are a professional legal translator specializing in Indian Election Commission terminology. 
    Translate the text: "${text}" into native ${targetLangName} script. 
    Maintain official, respectful, and authoritative voting context.`;
    
    if (simplify) prompt += ` Also, simplify the language for someone with cognitive challenges while keeping the meaning.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text?.trim() || text;
  } catch (error) {
    return text;
  }
};

/**
 * Batch translates a UI configuration object with strict error handling and JSON recovery.
 */
export const translateUIObject = async (uiStrings: any, targetLangName: string, simplify: boolean): Promise<any> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || (targetLangName.toLowerCase().includes('english') && !simplify)) return uiStrings;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are the Official Translation System for the Inclusive Voting Framework of India.
    TASK: Translate all VALUES in the provided JSON into ${targetLangName} script.
    CONTEXT: Government Voting, Election Security, and Citizen Empowerment.
    RULES:
    1. STRICTLY maintain all JSON keys.
    2. Translate values into accurate, context-appropriate ${targetLangName} terminology.
    3. If "simplify" is true, use clear, child-like yet respectful vocabulary.
    4. Only return valid JSON. No conversational text.
    
    SIMPLIFY: ${simplify}
    JSON: ${JSON.stringify(uiStrings)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const raw = response.text || "";
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error("Invalid JSON structure in AI response");
    
    const cleaned = raw.substring(start, end + 1);
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Batch translation failed, falling back to base strings:", error);
    return uiStrings;
  }
};

export const getAIAssistance = async (query: string, context: string, langName: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "Assistant unavailable.";
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a voting assistant. Help the user in native ${langName}. Tone: Sweet, helpful, official. 
      Context: "${context}". 
      User Query: "${query}".`,
    });
    return response.text || "I am here to help.";
  } catch (error) {
    return "Error connecting to assistant.";
  }
};

/**
 * Find voting locations using Google Maps grounding.
 */
export const searchVotingLocations = async (query: string, lat?: number, lng?: number): Promise<{ text: string, links: any[] }> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return { text: "Location service unavailable.", links: [] };

  try {
    const ai = new GoogleGenAI({ apiKey });
    const config: any = {
      tools: [{ googleMaps: {} }]
    };

    if (lat && lng) {
      config.toolConfig = {
        retrievalConfig: {
          latLng: { latitude: lat, longitude: lng }
        }
      };
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find official voting locations or polling booths near: "${query}". Provide a helpful summary.`,
      config,
    });

    const text = response.text || "Here are some locations found.";
    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, links };
  } catch (error) {
    console.error("Maps grounding failed:", error);
    return { text: "Unable to find specific polling stations at this time. Please check the official ECI website.", links: [] };
  }
};
