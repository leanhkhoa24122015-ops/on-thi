
export default async function handler(req, res) {
    const allowedOrigin = process.env.ALLOWED_ORIGIN;

    // Cấu hình CORS
    const origin = req.headers.origin;

    if (allowedOrigin && origin !== allowedOrigin) {
        return res.status(403).json({
            error: "Nguồn truy cập không được phép."
        });
    }

    if (origin && allowedOrigin) {
        res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    }

    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Chỉ hỗ trợ phương thức POST."
        });
    }

    // Kiểm tra API key
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "Máy chủ chưa được cấu hình API key."
        });
    }

    try {
        const { subject, question, answer } = req.body || {};

        // Kiểm tra dữ liệu đầu vào
        if (
            typeof subject !== "string" ||
            typeof question !== "string" ||
            typeof answer !== "string" ||
            !question.trim() ||
            !answer.trim()
        ) {
            return res.status(400).json({
                error: "Vui lòng nhập môn học, đề bài và bài làm."
            });
        }

        if (
            subject.length > 100 ||
            question.length > 5000 ||
            answer.length > 10000
        ) {
            return res.status(400).json({
                error: "Nội dung quá dài."
            });
        }

        const prompt = `
Môn học: ${subject}

Đề bài:
${question}

Bài làm của học sinh:
${answer}

Hãy đánh giá bài làm của học sinh lớp 6 bằng tiếng Việt.

Yêu cầu:
1. Nhận xét mức độ đúng và đầy đủ của kiến thức.
2. Nêu những điểm học sinh đã làm tốt.
3. Chỉ ra những chỗ chưa chính xác hoặc còn thiếu.
4. Đưa ra gợi ý cải thiện.
5. Viết một câu trả lời tham khảo ngắn gọn, phù hợp trình độ lớp 6.

Không bịa ra kiến thức. Nếu đề bài thiếu dữ kiện, hãy nói rõ.
Không khẳng định đây là điểm chính thức của giáo viên.
Trình bày thân thiện, dễ hiểu.
`;

        const response = await fetch(
            "https://api.openai.com/v1/responses",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: process.env.OPENAI_MODEL || "gpt-5.5",
                    instructions:
                        "Bạn là trợ lý học tập dành cho học sinh lớp 6. Hãy phản hồi bằng tiếng Việt, chính xác, dễ hiểu và khuyến khích học sinh tự học.",
                    input: prompt,
                    max_output_tokens: 1200
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenAI API error:", data);

            return res.status(502).json({
                error: "AI chưa thể đánh giá bài làm. Vui lòng thử lại sau."
            });
        }

        // Lấy nội dung trả lời
        let result = data.output_text || "";

        if (!result && Array.isArray(data.output)) {
            result = data.output
                .filter(item => item.type === "message")
                .flatMap(item => item.content || [])
                .filter(item => item.type === "output_text")
                .map(item => item.text)
                .join("\n");
        }

        if (!result) {
            return res.status(502).json({
                error: "AI không trả về nội dung đánh giá."
            });
        }

        return res.status(200).json({
            success: true,
            result
        });

    } catch (error) {
        console.error("Grade API error:", error);

        return res.status(500).json({
            error: "Đã xảy ra lỗi máy chủ."
        });
    }
}
