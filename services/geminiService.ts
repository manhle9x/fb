import { GoogleGenAI, Type } from "@google/genai";
import { Platform, MediaType, DownloadResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeUrl = async (url: string): Promise<DownloadResult> => {
  await new Promise(resolve => setTimeout(resolve, 2000));

  try {
    const model = "gemini-3-flash-preview";
    const prompt = `Phân tích URL: "${url}". Trả về JSON: nền tảng, loại nội dung (VIDEO/IMAGE), tiêu đề tiếng Việt, dung lượng, chất lượng.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            platform: { type: Type.STRING, enum: ["Facebook", "TikTok", "Instagram", "YouTube", "Twitter", "Pinterest", "Threads", "Unknown"] },
            mediaType: { type: Type.STRING },
            title: { type: Type.STRING },
            fileSize: { type: Type.STRING },
            quality: { type: Type.STRING }
          }
        }
      }
    });

    const json = JSON.parse(response.text || "{}");

    // --- BƯỚC QUAN TRỌNG: TÍCH HỢP API THẬT TẠI ĐÂY ---
    // Ví dụ: const realMedia = await fetch(`https://api.rapidapi.com/download?url=${url}`);
    // Hiện tại chúng ta sẽ giả lập link tải là chính nó hoặc một file mẫu để demo
    const mockDownloadUrl = url; 

    return {
      id: Math.random().toString(36).substr(2, 9),
      originalUrl: url,
      platform: (json.platform as Platform) || Platform.UNKNOWN,
      mediaType: json.mediaType === "IMAGE" ? MediaType.IMAGE : MediaType.VIDEO,
      title: json.title || "Nội dung đa phương tiện",
      thumbnailUrl: `https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop`,
      downloadUrl: mockDownloadUrl, // Khi có API thật, hãy gán link video/ảnh trực tiếp vào đây
      fileSize: json.fileSize || "15 MB",
      quality: json.quality || "1080p HD",
      timestamp: Date.now()
    };
  } catch (error) {
    throw error;
  }
};
