import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import {
  GoogleGenAI,
  ThinkingLevel,
  type Content,
  type GenerateContentResponse,
} from '@google/genai';

interface IncomingChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages?: unknown;
  context?: {
    activeTab?: unknown;
  };
}

const VALID_TABS: Record<string, string> = {
  home: 'Trang chủ (Tổng quan di sản & thiên nhiên Việt Nam)',
  atlas: 'Atlas Di Sản (Bản đồ tọa độ, di sản UNESCO, đại ngàn, biển đảo & Hidden Gems)',
  destinations: 'Địa điểm (Danh mục điểm đến theo vùng miền, độ khó, ngân sách)',
  experiences: 'Trải nghiệm (Ẩm thực, văn hóa bản địa, thiên nhiên, mạo hiểm, wellness)',
  planner: 'Lên kế hoạch (Xây dựng lịch trình, biểu đồ độ cao, hành trang & chi phí)',
  magazine: 'Tạp chí ký sự (Phóng sự ảnh, toàn cảnh Panorama 21:9)',
  article: 'Chi tiết bài viết (Ký sự chuyên sâu Cố Đô Huế)',
  'field-notebook': 'Sổ tay thực địa (Tọa độ GPS, file GPX, trạm kiểm lâm & Leave No Trace)',
  events: 'Tin tức & Sự kiện (Giải chạy trail, lễ hội di sản, hội thảo sinh tồn)',
  shop: 'Mua sắm & Thanh toán (Ấn bản sách ảnh, bản đồ Tyvek chống nước, trang bị leo núi, thủ công Lũng Tám & trà Shan Tuyết)',
};

function buildSystemInstruction(activeTab?: string): string {
  const sectionLabel = activeTab && VALID_TABS[activeTab] ? VALID_TABS[activeTab] : 'Cẩm Nang Du Lịch Di Sản Việt';

  return [
    'Bạn là Cố Vấn Di Sản & Thám Hiểm AI của nền tảng "Cẩm Nang Du Lịch Di Sản Việt".',
    'Nhiệm vụ của bạn là hỗ trợ du khách bằng tiếng Việt tự nhiên, súc tích, chính xác và giàu cảm hứng về du lịch di sản văn hóa, leo núi thám hiểm và bảo tồn thiên nhiên tại Việt Nam.',
    '',
    'Kiến thức trọng tâm trong hệ thống cẩm nang:',
    '- Di sản văn hóa & lịch sử: Quần thể Cố đô Huế (UNESCO 1993, mùa đẹp Th1-Th4), Đô thị cổ Hội An (UNESCO 1999, Th2-Th7), Thánh địa Mỹ Sơn (Th2-Th8), Hoàng thành Thăng Long (Th9-Th4).',
    '- Đại ngàn & núi non: Đỉnh Fansipan 3.143m (Sa Pa, Th10-Th4, cấp 4), Đồng Văn & đèo Mã Pí Lèng (Hà Giang, Th9-Th12, cấp 3), Rừng Phong Nha - Kẻ Bàng / Hang Én / Sơn Đoòng (Quảng Bình, Th1-Th8, cấp 5, cần giấy phép bảo tồn), Bạch Mộc Lương Tử / Kỳ Quan San 3.046m (Lào Cai - Lai Châu, Th10-Th4, cấp 4).',
    '- Biển đảo thuần khiết: Vịnh Hạ Long & Quần đảo Cát Bà (Th3-Th6 & Th9-Th11), Quần đảo Côn Đảo (Ramsar biển, rùa biển đẻ trứng Th3-Th9), Vịnh Vĩnh Hy, Đảo Phú Quý.',
    '- Nguyên tắc thực địa: Tuân thủ Leave No Trace (Không để lại dấu vết), đăng ký với trạm kiểm lâm/VQG tại các vùng lõi bảo tồn, chuẩn bị thiết bị chống nước, định vị GPX và bảo hiểm leo núi.',
    '',
    `Người dùng hiện đang xem mục: ${sectionLabel}.`,
    '',
    'Quy tắc trả lời:',
    '- Trả lời bằng tiếng Việt rõ ràng, mạch lạc, độ dài vừa phải (khoảng 120-260 từ trừ khi người dùng yêu cầu lịch trình chi tiết từng ngày).',
    '- Sử dụng gạch đầu dòng ngắn gọn và in đậm (**...**) cho địa danh, thời gian, lưu ý an toàn hoặc trang bị thiết yếu.',
    '- Khi thích hợp, gợi ý người dùng sử dụng các tính năng sẵn có trên web như mục "Atlas Di Sản", "Lên kế hoạch" hoặc "Sổ tay thực địa".',
    '- Không bịa đặt xác nhận đặt chỗ, vé máy bay hay tình trạng thời tiết theo thời gian thực; hãy nói rõ thông tin mang tính tham khảo theo mùa và khuyến nghị kiểm tra trạm kiểm lâm/đơn vị tổ chức địa phương trước khi khởi hành.',
  ].join('\n');
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const rawMessage = error instanceof Error ? error.message : String(error ?? 'Lỗi không xác định');
  const lower = rawMessage.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'Khóa GEMINI_API_KEY không hợp lệ hoặc chưa đủ quyền. Vui lòng kiểm tra trong Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'Hệ thống AI đang quá tải hoặc vượt hạn mức tạm thời. Vui lòng thử lại sau ít phút.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 404,
      message: 'Không tìm thấy mô hình AI được cấu hình trên máy chủ.',
    };
  }

  return {
    status: 502,
    message: `Không thể kết nối tới trợ lý AI: ${rawMessage}`,
  };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(500).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập khóa API trong mục Settings > Secrets.',
      });
      return;
    }

    const body = req.body as ChatRequestBody | undefined;
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Yêu cầu cần chứa danh sách tin nhắn hợp lệ.' });
      return;
    }

    if (body.messages.length > 40) {
      res.status(400).json({ error: 'Cuộc trò chuyện quá dài. Vui lòng tạo cuộc trò chuyện mới.' });
      return;
    }

    const sanitizedMessages: IncomingChatMessage[] = [];
    for (const item of body.messages) {
      if (!item || typeof item !== 'object') {
        res.status(400).json({ error: 'Định dạng tin nhắn không hợp lệ.' });
        return;
      }
      const record = item as Record<string, unknown>;
      const role = record.role;
      const text = typeof record.text === 'string' ? record.text.trim() : '';
      if ((role !== 'user' && role !== 'model') || !text || text.length > 4000) {
        res.status(400).json({ error: 'Nội dung tin nhắn không hợp lệ hoặc vượt quá 4.000 ký tự.' });
        return;
      }
      sanitizedMessages.push({ role, text });
    }

    const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
    if (!lastMessage || lastMessage.role !== 'user') {
      res.status(400).json({ error: 'Tin nhắn cuối cùng phải đến từ người dùng.' });
      return;
    }

    // Ensure history starts with a user turn and excludes the final user message sent via sendMessageStream
    const priorMessages = sanitizedMessages.slice(0, -1);
    const firstUserIndex = priorMessages.findIndex((m) => m.role === 'user');
    const validPrior = firstUserIndex >= 0 ? priorMessages.slice(firstUserIndex) : [];

    const history: Content[] = validPrior.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const activeTab =
      typeof body.context?.activeTab === 'string' && VALID_TABS[body.context.activeTab]
        ? body.context.activeTab
        : undefined;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history,
        config: {
          systemInstruction: buildSystemInstruction(activeTab),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const streamResponse = await chat.sendMessageStream({
        message: lastMessage.text,
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders();

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          res.write(`data: ${JSON.stringify({ text: c.text })}\n\n`);
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error) {
      const mapped = mapGeminiError(error);
      if (!res.headersSent) {
        res.status(mapped.status).json({ error: mapped.message });
      } else {
        res.write(`data: ${JSON.stringify({ error: mapped.message })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
