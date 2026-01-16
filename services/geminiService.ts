
import { GoogleGenAI } from "@google/genai";
import type { FormState } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Using gemini-3-flash-preview for quick script generation
export const generateScript = async (formState: FormState): Promise<string[]> => {
    const { idea, styles, additionalReqs, language, numSegments } = formState;

    const prompt = `
        Bạn là một nhà biên kịch video ngắn (TikTok/Reels/Shorts) chuyên nghiệp. 
        Hãy viết một kịch bản hấp dẫn dựa trên ý tưởng: "${idea}".
        
        YÊU CẦU:
        1. Ngôn ngữ: ${language}.
        2. Cấu trúc: Chia thành chính xác ${numSegments} đoạn văn. 
        3. Mỗi đoạn văn phải là một diễn biến hành động rõ ràng để có thể mô tả bằng hình ảnh.
        4. Phong cách chủ đạo: ${styles}.
        5. Yêu cầu thêm: ${additionalReqs || 'Không có'}.

        ĐẦU RA: Chỉ trả về nội dung kịch bản, các đoạn cách nhau bằng 2 dấu xuống dòng. Không thêm bất kỳ văn bản dẫn nhập nào.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
    });
    
    const text = response.text?.trim();
    if (!text) {
        throw new Error("Không thể tạo kịch bản. Vui lòng thử lại.");
    }
    return text.split('\n\n').filter(p => p.trim() !== '');
};

// Using gemini-3-pro-preview for complex character analysis
export const analyzeCharacters = async (script: string[], language: string): Promise<string> => {
    const scriptText = script.join('\n\n');
    const profileHeader = language === 'Tiếng Việt' ? 'Hồ sơ nhân vật đồng nhất' : 'Consistent Character Profiles';

    const prompt = `
        Bạn là chuyên gia thiết kế nhân vật trong điện ảnh. 
        Hãy phân tích kịch bản dưới đây và tạo hồ sơ nhận dạng hình ảnh cực kỳ chi tiết cho các nhân vật chính (C1, C2,...).
        
        Mục tiêu: Tạo ra các mô tả Visual Identity để khi đưa vào AI Image Generator, nhân vật sẽ luôn trông giống hệt nhau.
        
        Đối với mỗi nhân vật, hãy cung cấp bằng TIẾNG ANH (để tối ưu cho các bộ tạo ảnh):
        - Identity Code: (C1, C2...)
        - Visual Markers: (Những đặc điểm nhận dạng không đổi: màu mắt, hình dáng mũi, sẹo, nốt ruồi...)
        - Physicality: (Chiều cao, vóc dáng, nước da...)
        - Hair & Grooming: (Kiểu tóc, màu tóc, độ dài cụ thể...)
        - Signature Outfit: (Trang phục đặc trưng xuyên suốt kịch bản...)

        Kịch bản:
        ---
        ${scriptText}
        ---

        Đầu ra bắt đầu bằng tiêu đề "${profileHeader}".
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
    });

    const text = response.text?.trim();
     if (!text) {
        throw new Error("Không thể phân tích nhân vật.");
    }
    return text;
};

// Using gemini-3-pro-preview for final prompt engineering with character consistency
export const generatePrompts = async (formState: FormState, script: string[], characterProfiles: string): Promise<string> => {
    const { styles, language } = formState;
    const scriptText = script.map((seg, index) => `Phân cảnh ${index + 1}: ${seg}`).join('\n\n');
    
    const prompt = `
        Bạn là một đạo diễn hình ảnh và kỹ sư Prompt chuyên nghiệp cho các hệ thống như Midjourney/Leonardo.
        Nhiệm vụ: Chuyển kịch bản thành Lời dẫn và Gợi ý Video (Video Prompt) chi tiết.

        QUY TẮC CỐT LÕI (CỰC KỲ QUAN TRỌNG):
        1. TÍNH NHẤT QUÁN NHÂN VẬT: Bất cứ khi nào một nhân vật (C1, C2...) xuất hiện trong cảnh, bạn KHÔNG ĐƯỢC chỉ gọi tên họ. Bạn PHẢI chèn TOÀN BỘ mô tả chi tiết từ hồ sơ nhân vật vào prompt video để đảm bảo AI tạo ảnh không bị lệch mặt/dáng.
        2. CẤU TRÚC: Mỗi đoạn kịch bản gốc phải được chia thành 4 bước nhỏ (4 cặp Lời dẫn - Prompt).
        3. PHONG CÁCH: Mọi prompt video phải bắt đầu bằng: "${styles}".
        4. NGÔN NGỮ: Lời dẫn bằng ${language}. Prompt Video bằng TIẾNG ANH.

        ĐỊNH DẠNG ĐẦU RA MẪU:
        Đoạn 1
        [Nội dung kịch bản gốc]
        
        Lời dẫn chuyện 1.1
        [Nội dung]
        Video Prompt
        [Mô tả hình ảnh chi tiết kèm hồ sơ nhân vật]
        
        ... (tiếp tục cho đến hết)

        Dữ liệu đầu vào:
        HỒ SƠ NHÂN VẬT:
        ${characterProfiles}
        
        KỊCH BẢN:
        ${scriptText}
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
    });
    
    const text = response.text?.trim();
     if (!text) {
        throw new Error("Lỗi khi tạo lời dẫn và prompt.");
    }
    return text;
};
