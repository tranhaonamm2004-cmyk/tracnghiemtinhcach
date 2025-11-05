// Per guidelines, import GoogleGenAI from "@google/genai"
import { GoogleGenAI } from "@google/genai";

// Per guidelines, initialize with apiKey from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Fetches a detailed description for a given MBTI personality type using the Gemini API.
 * @param mbtiType The 4-letter MBTI type (e.g., "INTJ").
 * @returns A promise that resolves to a Markdown-formatted string describing the personality type.
 */
export const getMbtiDescription = async (mbtiType: string): Promise<string> => {
  try {
    // Per guidelines, use gemini-2.5-flash for complex text tasks that require specific outputs.
    const model = "gemini-2.5-flash";

    // A significantly more detailed prompt to get a structured, professional, and empathetic response.
    const prompt = `
      Với vai trò là một chuyên gia tư vấn hướng nghiệp tận tâm và thấu hiểu, hãy viết một bài phân tích sâu sắc và truyền cảm hứng về nhóm tính cách MBTI ${mbtiType}.

      **Yêu cầu về giọng văn:**
      - Sử dụng ngôn ngữ ấm áp, giàu cảm xúc, và mang tính cá nhân.
      - Tránh văn phong học thuật, khô khan. Hãy viết như đang trò chuyện và chia sẻ một cách chân thành.
      - Mục tiêu là giúp người đọc cảm thấy được thấu hiểu, tự tin vào tiềm năng của bản thân và có được định hướng rõ ràng.

      **Yêu cầu về cấu trúc và nội dung (sử dụng Markdown):**

      ### Xin chào bạn, một ${mbtiType} đích thực! Đây là bức chân dung về bạn...
      (Một đoạn mở đầu ngắn gọn, thân thiện để giới thiệu về bản chất của nhóm tính cách ${mbtiType}).

      ### Những viên ngọc quý trong tính cách của bạn
      (Phần này tương đương **Điểm mạnh**. Liệt kê 3-4 điểm mạnh cốt lõi dưới dạng gạch đầu dòng, kèm theo giải thích ngắn gọn, tập trung vào cách những điểm mạnh này tỏa sáng trong cuộc sống và công việc).

      ### Những thử thách nhỏ trên hành trình phát triển
      (Phần này tương đương **Điểm yếu**. Nêu ra 2-3 thách thức một cách nhẹ nhàng, mang tính xây dựng. Thay vì gọi là "điểm yếu", hãy gọi là "khía cạnh cần hoàn thiện" hoặc "thử thách", và gợi ý cách để cải thiện).

      ### Con đường sự nghiệp dành riêng cho bạn
      (Đây là phần quan trọng nhất, cần chi tiết và cụ thể).
      *   **Kỹ năng bẩm sinh của bạn:** Phân tích các kỹ năng cứng và mềm mà người thuộc nhóm ${mbtiType} thường sở hữu.
      *   **Môi trường làm việc lý tưởng:** Mô tả loại môi trường (văn hóa công ty, tính chất công việc) giúp bạn thăng hoa.
      *   **Gợi ý ngành nghề phù hợp:** Đề xuất 2-3 lĩnh vực sự nghiệp cụ thể.
      *   **Top 5 công ty hàng đầu:** Với mỗi lĩnh vực được đề xuất, hãy **liệt kê top 5 công ty nổi bật nhất** dựa trên các báo cáo và thống kê uy tín (ví dụ: Anphabe, VietnamWorks, TopCV, Glassdoor...) **trong vòng 6 tháng gần nhất**. Chỉ cần liệt kê tên công ty.

      ### Về các mối quan hệ
      (Mô tả ngắn gọn cách bạn thể hiện tình cảm và tương tác trong các mối quan hệ bạn bè, gia đình và tình yêu).

      Hãy đảm bảo toàn bộ bài viết liền mạch, tích cực và mang lại giá trị thực tiễn cho người đọc đang trên con đường định hướng bản thân và sự nghiệp.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    // Per guidelines, extract text directly from the 'text' property.
    return response.text;

  } catch (error) {
    console.error(`Error fetching description for ${mbtiType}:`, error);
    // Return a user-friendly error message in Vietnamese.
    return `Đã xảy ra lỗi khi tạo mô tả cho ${mbtiType}. Vui lòng thử lại sau.`;
  }
};