import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Headphones, Mail, Phone, Send } from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/constants';
import { useStore } from '../context/StoreContext';

const FAQ_GROUPS: ('Tất cả' | FaqItem['group'])[] = [
  'Tất cả',
  'Đặt hàng',
  'Thanh toán',
  'Bảo quản',
  'Giao hàng',
  'Đổi trả',
];

export const SupportPage: React.FC = () => {
  const { user, tickets, submitSupportTicket } = useStore();
  const [activeGroup, setActiveGroup] = useState<'Tất cả' | FaqItem['group']>('Tất cả');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Contact Support Form
  const [name, setName] = useState(user?.name || '');
  const [contact, setContact] = useState(user?.phone || user?.email || '');
  const [orderCode, setOrderCode] = useState('');
  const [topic, setTopic] = useState('Hỏi về đơn hàng & giao nhận');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const filteredFaqs =
    activeGroup === 'Tất cả'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.group === activeGroup);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || message.trim().length < 8) {
      setError('Vui lòng nhập họ tên, thông tin liên hệ và nội dung cần hỗ trợ (tối thiểu 8 ký tự).');
      return;
    }
    setError('');
    submitSupportTicket({
      name: name.trim(),
      contact: contact.trim(),
      orderCode: orderCode.trim() || undefined,
      topic,
      message: message.trim(),
    });
    setMessage('');
    setOrderCode('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-12">
      <div className="pb-6 border-b border-[#DCE4DC]">
        <p className="text-sm font-semibold text-[#1B6B3A]">Trung tâm hỗ trợ GF Mall</p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#132219]">
          Câu hỏi thường gặp &amp; Liên hệ hỗ trợ
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#516358] max-w-2xl">
          Giải đáp nhanh về cách đặt hàng, thanh toán, bảo quản nông sản tươi sống, giao nhận lạnh và chính sách đổi trả.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: FAQ Accordion */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            {FAQ_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeGroup === group
                    ? 'bg-[#1B6B3A] text-white'
                    : 'bg-white border border-[#DCE4DC] text-[#3C4F43] hover:border-[#1B6B3A]'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#DCE4DC] rounded-2xl divide-y divide-[#EFF3EF] overflow-hidden">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-[#F7F9F7] transition-colors"
                  >
                    <div>
                      <span className="text-xs font-medium text-[#1B6B3A]">{faq.group}</span>
                      <p className="mt-0.5 font-display text-base font-semibold text-[#132219]">
                        {faq.question}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#516358] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#516358] shrink-0 mt-1" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#3C4F43] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Contact Form & Channels */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Headphones className="w-5 h-5 text-[#1B6B3A]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#132219]">
                Gửi yêu cầu hỗ trợ trực tiếp
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3C4F43] p-3.5 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1B6B3A] shrink-0" />
                <span>Hotline (Demo): 1900 6886</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1B6B3A] shrink-0" />
                <span>hotro@gfmall-demo.vn</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="sup-name" className="block text-sm font-medium text-[#132219] mb-1">
                  Họ và tên *
                </label>
                <input
                  id="sup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div>
                <label htmlFor="sup-contact" className="block text-sm font-medium text-[#132219] mb-1">
                  Số điện thoại hoặc Email *
                </label>
                <input
                  id="sup-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="0912345678 hoặc email"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sup-topic" className="block text-sm font-medium text-[#132219] mb-1">
                    Chủ đề
                  </label>
                  <select
                    id="sup-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  >
                    <option>Hỏi về đơn hàng &amp; giao nhận</option>
                    <option>Yêu cầu đổi trả hàng tươi sống</option>
                    <option>Tư vấn bảo quản nông sản</option>
                    <option>Hợp tác nhà cung cấp / HTX</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sup-order" className="block text-sm font-medium text-[#132219] mb-1">
                    Mã đơn (nếu có)
                  </label>
                  <input
                    id="sup-order"
                    type="text"
                    value={orderCode}
                    onChange={(e) => setOrderCode(e.target.value)}
                    placeholder="GFM-..."
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sup-msg" className="block text-sm font-medium text-[#132219] mb-1">
                  Nội dung cần hỗ trợ *
                </label>
                <textarea
                  id="sup-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hãy mô tả chi tiết để đội ngũ GF Mall hỗ trợ bạn nhanh nhất..."
                  className="w-full p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              {error && <p className="text-xs text-[#B91C1C]">{error}</p>}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm hover:bg-[#14532D] inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Gửi yêu cầu hỗ trợ</span>
              </button>
            </form>
          </div>

          {tickets.length > 0 && (
            <div className="bg-white border border-[#DCE4DC] rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#132219]">
                Yêu cầu bạn đã gửi ({tickets.length})
              </h3>
              <ul className="space-y-2.5 text-xs">
                {tickets.slice(0, 3).map((t) => (
                  <li key={t.id} className="p-3 rounded-lg bg-[#F7F9F7] border border-[#E5ECE6]">
                    <div className="flex justify-between gap-2 font-semibold text-[#132219]">
                      <span className="font-mono">{t.id} · {t.topic}</span>
                      <span className="text-[#1B6B3A]">{t.status}</span>
                    </div>
                    <p className="mt-1 text-[#516358] line-clamp-2">{t.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
