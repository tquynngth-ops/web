import React, { useState, useRef, useEffect } from 'react';
import { NavigationTab } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface HeritageChatWidgetProps {
  activeTab: NavigationTab;
  onNavigateTab?: (tab: NavigationTab) => void;
}

const STARTER_PROMPTS = [
  'Gợi ý lịch trình 3N2Đ khám phá Cố Đô Huế & Hội An',
  'Xin giấy phép và chuẩn bị đồ khi trekking Phong Nha - Hang Én?',
  'Mùa nào săn mây đẹp nhất ở Fansipan & Bạch Mộc Lương Tử?',
  'So sánh trải nghiệm Vịnh Hạ Long – Cát Bà và Quần đảo Côn Đảo',
];

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#012d1d]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <p className="text-sm leading-relaxed whitespace-pre-wrap">{text}</p>;
  }

  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="space-y-1.5 pl-4 my-1.5 list-disc marker:text-[#a73918]">
        {listBuffer.map((item, i) => (
          <li key={i} className="text-sm leading-relaxed text-[#2f3632]">
            {renderInlineBold(item)}
          </li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (/^[-*•]\s+/.test(trimmed)) {
      listBuffer.push(trimmed.replace(/^[-*•]\s+/, ''));
    } else {
      flushList(`b-${index}`);
      if (trimmed.length > 0) {
        blocks.push(
          <p key={`p-${index}`} className="text-sm leading-relaxed text-[#2f3632]">
            {renderInlineBold(trimmed)}
          </p>
        );
      }
    }
  });
  flushList('end');

  return <div className="space-y-2">{blocks}</div>;
}

export const HeritageChatWidget: React.FC<HeritageChatWidgetProps> = ({
  activeTab,
  onNavigateTab,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const sendMessage = async (promptText?: string) => {
    const textToSend = (promptText ?? input).trim();
    if (!textToSend || isLoading) return;

    setError(null);
    if (!promptText) setInput('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend,
    };

    const assistantId = `model-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages([
      ...nextHistory,
      { id: assistantId, role: 'model', text: '' },
    ]);
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map(({ role, text }) => ({ role, text })),
          context: { activeTab },
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errMessage = `Máy chủ phản hồi lỗi (${response.status}).`;
        try {
          const data = (await response.json()) as { error?: string };
          if (data.error) errMessage = data.error;
        } catch {
          // Keep default error message
        }
        throw new Error(errMessage);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Không thể đọc luồng phản hồi từ máy chủ.');
      }

      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const line = evt
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          const payload = line.slice(6).trim();
          if (payload === '[DONE]') continue;

          try {
            const parsed = JSON.parse(payload) as { text?: string; error?: string };
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.text) {
              accumulatedText += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, text: accumulatedText } : m
                )
              );
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              throw parseErr;
            }
          }
        }
      }

      if (!accumulatedText.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        setError('Trợ lý AI chưa trả về nội dung. Vui lòng thử gửi lại.');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Đã xảy ra lỗi khi kết nối trợ lý AI.';
      setError(message);
      setMessages((prev) =>
        prev.filter((m) => !(m.id === assistantId && !m.text.trim()))
      );
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setMessages([]);
    setError(null);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Trigger */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#012d1d] hover:bg-[#1b4332] text-[#fdfae7] shadow-[0_12px_32px_rgba(1,45,29,0.28)] border border-[#c1ecd4]/20 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          aria-label="Mở Trợ lý Di Sản AI"
        >
          <span className="w-8 h-8 rounded-xl bg-[#a73918] text-white flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[19px]">explore</span>
          </span>
          <div className="text-left pr-1">
            <div className="font-display font-bold text-sm leading-tight whitespace-nowrap">
              Trợ lý Di Sản AI
            </div>
            <div className="text-[11px] text-[#c1ecd4] leading-tight whitespace-nowrap">
              Hỏi tuyến điểm &amp; thực địa
            </div>
          </div>
        </button>
      )}

      {/* Expandable Chat Drawer */}
      {isOpen && (
        <aside
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[45] w-[calc(100vw-2rem)] sm:w-[420px] h-[590px] max-h-[calc(100vh-6rem)] bg-[#fdfae7] border border-[#c1c8c2]/60 rounded-2xl shadow-[0_24px_64px_rgba(27,43,33,0.28)] flex flex-col overflow-hidden"
          aria-label="Cửa sổ Trợ lý Di Sản AI"
        >
          {/* Header */}
          <div className="bg-[#012d1d] text-[#fdfae7] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0 border-b border-[#1b4332]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#1b4332] border border-[#c1ecd4]/25 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-[#c1ecd4]">
                  travel_explore
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-sm sm:text-base leading-tight truncate">
                  Cố Vấn Di Sản &amp; Thám Hiểm AI
                </h3>
                <p className="text-[11px] text-[#c1ecd4]/85 truncate">
                  Tư vấn lịch trình, mùa đẹp &amp; an toàn thực địa
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-[#c1ecd4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Cuộc trò chuyện mới"
                >
                  <span className="material-symbols-outlined text-[19px]">refresh</span>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-[#c1ecd4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Đóng trợ lý (Esc)"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#fdfae7]">
            {/* Welcome Card */}
            <div className="bg-[#f1eedb] border border-[#c1c8c2]/45 rounded-xl p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-[#a73918] mt-0.5 shrink-0">
                  auto_stories
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#012d1d]">
                    Xin chào nhà thám hiểm!
                  </p>
                  <p className="text-xs leading-relaxed text-[#414844]">
                    Tôi có thể giúp bạn lên cung đường di sản UNESCO, tính mùa đẹp leo Fansipan – Bạch Mộc, tư vấn giấy phép Phong Nha hay chuẩn bị hành trang Leave No Trace.
                  </p>
                </div>
              </div>

              {onNavigateTab && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigateTab('planner')}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#fdfae7] hover:bg-white text-[#012d1d] border border-[#c1c8c2]/50 transition-colors cursor-pointer"
                  >
                    Mở Lên kế hoạch →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('field-notebook')}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#fdfae7] hover:bg-white text-[#012d1d] border border-[#c1c8c2]/50 transition-colors cursor-pointer"
                  >
                    Sổ tay thực địa →
                  </button>
                </div>
              )}
            </div>

            {/* Starter Prompts (only before first message) */}
            {messages.length === 0 && (
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#717973] font-semibold px-0.5">
                  Gợi ý câu hỏi nhanh
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs text-[#1c1c11] bg-[#f6f3e0] hover:bg-[#ece9d6] border border-[#c1c8c2]/45 rounded-xl px-3.5 py-2.5 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="leading-snug">{prompt}</span>
                      <span className="material-symbols-outlined text-[16px] text-[#a73918] shrink-0">
                        arrow_forward
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl ${
                      isUser
                        ? 'bg-[#012d1d] text-[#fdfae7] rounded-br-sm shadow-sm'
                        : 'bg-[#f1eedb] text-[#1c1c11] border border-[#c1c8c2]/45 rounded-bl-sm'
                    }`}
                  >
                    {msg.text ? (
                      <FormattedMessage text={msg.text} isUser={isUser} />
                    ) : (
                      <div className="flex items-center gap-2 py-1 text-xs text-[#414844]">
                        <span className="w-2 h-2 rounded-full bg-[#a73918] animate-pulse" />
                        <span>Đang tra cứu cẩm nang...</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Error Banner */}
            {error && (
              <div className="bg-[#a73918]/10 border border-[#a73918]/35 rounded-xl p-3 text-xs text-[#862201] flex items-start gap-2">
                <span className="material-symbols-outlined text-[17px] shrink-0 mt-0.5">
                  error
                </span>
                <div className="flex-1 space-y-1">
                  <p className="leading-relaxed font-medium">{error}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="text-[#862201]/70 hover:text-[#862201] cursor-pointer"
                  aria-label="Đóng thông báo lỗi"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="border-t border-[#c1c8c2]/45 bg-[#f6f3e0] p-3 shrink-0"
          >
            <div className="flex items-end gap-2 bg-[#fdfae7] border border-[#c1c8c2]/70 focus-within:border-[#012d1d] rounded-xl px-3 py-2 transition-colors">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Hỏi về di sản, trekking, mùa đẹp..."
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm text-[#1c1c11] placeholder:text-[#717973] resize-none focus:outline-none max-h-24 leading-relaxed disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-3 py-1.5 rounded-lg bg-[#a73918] hover:bg-[#862201] disabled:bg-[#c1c8c2] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{isLoading ? 'Đang gửi' : 'Gửi'}</span>
                <span className="material-symbols-outlined text-[16px]">send</span>
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
};
