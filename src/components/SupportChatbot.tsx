import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_QUESTIONS = [
  'Có mã giảm giá nào không?',
  'Phí giao hàng lạnh tính ra sao?',
  'Cách bảo quản rau củ tươi?',
  'Chính sách đổi trả hàng dập?',
  'Thanh toán hỗ trợ những cách nào?',
];

export const SupportChatbot: React.FC = () => {
  const { orders } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Xin chào! Đây là hộp hỗ trợ tự động (demo) của GF Mall. Bạn có thể chọn câu hỏi gợi ý, hỏi về bảo quản/đổi trả hoặc nhập mã đơn (VD: GFM-20261209-1042) để tra cứu nhanh.',
    },
  ]);

  const buildReply = (rawText: string): string => {
    const text = rawText.trim().toLowerCase();

    // Check order lookup first
    const orderMatch = rawText.match(/GFM-\d{8}-\d{4}/i);
    if (orderMatch) {
      const code = orderMatch[0].toUpperCase();
      const found = orders.find((o) => o.orderCode.toUpperCase() === code);
      if (found) {
        return `Đơn hàng ${found.orderCode} hiện đang ở trạng thái: "${found.status}". Tổng giá trị: ${new Intl.NumberFormat('vi-VN').format(found.total)}đ. Bạn có thể mở mục Đơn hàng để xem chi tiết 7 bước giao nhận.`;
      }
      return `Mình chưa tìm thấy đơn ${code} trên thiết bị này. Bạn hãy kiểm tra lại mã đơn trong mục Tài khoản → Đơn hàng nhé.`;
    }

    if (text.includes('giảm giá') || text.includes('mã') || text.includes('khuyến mãi') || text.includes('voucher')) {
      return 'Hiện tại bản demo có 3 mã ưu đãi: GFMALL10 (giảm 10% cho đơn từ 150.000đ), NONGSAU20 (giảm 20.000đ cho đơn từ 200.000đ) và FREESHIP (miễn phí giao hàng). Nhập trực tiếp ở bước Thanh toán nhé!';
    }

    if (text.includes('giao hàng') || text.includes('phí ship') || text.includes('vận chuyển') || text.includes('lạnh')) {
      return 'GF Mall miễn phí giao hàng lạnh cho đơn từ 300.000đ; đơn dưới mức này phí tiêu chuẩn là 25.000đ. Hàng rau củ và trái cây được đóng thùng thoáng khí lót bảo ôn, giao trong 24–48 giờ.';
    }

    if (text.includes('bảo quản') || text.includes('tủ lạnh') || text.includes('tươi')) {
      return 'Mẹo bảo quản nhanh: Rau ăn lá và cà chua bi nên để khô ráo trong hộp lót khăn giấy ở ngăn mát 4–8°C. Xoài và bơ sáp 034 còn ương hãy để nhiệt độ phòng cho chín tự nhiên rồi mới cất tủ lạnh.';
    }

    if (text.includes('đổi trả') || text.includes('dập') || text.includes('hỏng') || text.includes('khiếu nại')) {
      return 'Nếu nông sản bị dập nát hoặc giao thiếu, bạn vui lòng chụp ảnh trong 24 giờ sau khi đơn ở trạng thái "Đã giao" và nhấn "Yêu cầu hỗ trợ" ngay trong chi tiết đơn hàng để được đổi bù hoặc hoàn tiền.';
    }

    if (text.includes('thanh toán') || text.includes('cod') || text.includes('qr') || text.includes('chuyển khoản')) {
      return 'GF Mall hỗ trợ: (1) Thanh toán khi nhận hàng (COD), (2) Chuyển khoản ngân hàng bằng mã QR minh họa, và (3) Ví điện tử ở chế độ demo. Hệ thống demo không thu thập thông tin thẻ thật.';
    }

    if (text.includes('truy xuất') || text.includes('nguồn gốc') || text.includes('ocop') || text.includes('vietgap')) {
      return 'Tại trang chi tiết mỗi sản phẩm đều có khu vực Truy xuất nguồn gốc gồm mã QR mẫu và hành trình 6 bước (Vùng trồng → Chăm sóc → Thu hoạch → Sơ chế → Đóng gói → Vận chuyển). Đây là dữ liệu minh họa cho bản demo.';
    }

    return 'Cảm ơn câu hỏi của bạn! Mình là chatbot hỗ trợ demo, hiện trả lời tốt nhất các chủ đề: mã giảm giá, phí giao hàng lạnh, cách bảo quản, chính sách đổi trả, phương thức thanh toán, truy xuất nguồn gốc hoặc tra cứu mã đơn GFM-... Bạn cũng có thể gửi yêu cầu chi tiết tại trang Hỗ trợ.';
  };

  const sendMessage = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: buildReply(clean),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-[68px] right-3 md:bottom-4 md:right-4 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-12 h-12 md:w-auto md:h-12 md:px-4 rounded-full bg-[#1B6B3A] text-white shadow-lg hover:bg-[#14532D] inline-flex items-center justify-center gap-2 text-sm font-semibold transition-transform active:scale-95"
          aria-label="Mở khung chat hỗ trợ demo"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="hidden md:inline">Hỗ trợ nhanh</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Khung chat hỗ trợ demo GF Mall"
          className="w-[calc(100vw-1.5rem)] sm:w-96 bg-white border border-[#C6D4C7] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[68vh] md:max-h-[75vh]"
        >
          <div className="px-4 py-3.5 bg-[#1B6B3A] text-white flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-bold">Trợ lý FAQ GF Mall (Demo)</p>
              <p className="text-[11px] text-white/80">Giải đáp nhanh câu hỏi thường gặp</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center"
              aria-label="Thu gọn khung chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#F7F9F7] min-h-[240px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1B6B3A] text-white'
                      : 'bg-white border border-[#DCE4DC] text-[#132219]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-white border-t border-[#EFF3EF] flex gap-1.5 overflow-x-auto">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1.5 rounded-lg bg-[#F4F7F4] border border-[#DCE4DC] text-xs text-[#132219] hover:border-[#1B6B3A] whitespace-nowrap shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-[#DCE4DC] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi hoặc mã đơn GFM-..."
              className="flex-1 h-10 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Gửi tin nhắn"
              className="w-10 h-10 rounded-lg bg-[#1B6B3A] text-white flex items-center justify-center hover:bg-[#14532D] shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
