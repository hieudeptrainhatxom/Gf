import React, { useState } from 'react';
import { KeyRound, Mail, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AuthPage: React.FC = () => {
  const { loginUser, returnAfterAuth, showToast } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [method, setMethod] = useState<'phone' | 'email'>('phone');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Simulated OTP state
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');

  const handleSendSimulatedOtp = () => {
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^0\d{9,10}$/.test(cleanPhone)) {
      setError('Vui lòng nhập số điện thoại hợp lệ (10–11 chữ số bắt đầu bằng 0).');
      return;
    }
    setError('');
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput(code);
    showToast(`Mã OTP mô phỏng (demo) của bạn là: ${code}`, 'info');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && fullName.trim().length < 2) {
      setError('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    if (method === 'phone') {
      const cleanPhone = phone.replace(/\s+/g, '');
      if (!/^0\d{9,10}$/.test(cleanPhone)) {
        setError('Số điện thoại không hợp lệ.');
        return;
      }
      if (!generatedOtp) {
        setError('Vui lòng nhấn "Gửi mã OTP mô phỏng" trước khi xác nhận.');
        return;
      }
      if (otpInput.trim() !== generatedOtp) {
        setError(`Mã OTP chưa khớp. Mã mô phỏng hiện tại là ${generatedOtp}.`);
        return;
      }

      loginUser({
        name: fullName.trim() || `Khách hàng ${cleanPhone.slice(-4)}`,
        phone: cleanPhone,
        role: 'buyer',
      });
    } else {
      if (!email.includes('@') || !email.includes('.')) {
        setError('Vui lòng nhập địa chỉ email hợp lệ.');
        return;
      }
      if (password.length < 4) {
        setError('Mật khẩu cần tối thiểu 4 ký tự.');
        return;
      }
      loginUser({
        name: fullName.trim() || email.split('@')[0],
        email: email.trim(),
        role: 'buyer',
      });
    }
  };

  const handleQuickDemoBuyer = () => {
    loginUser({
      id: 'demo-buyer-01',
      name: 'Nguyễn Minh Anh',
      email: 'minhanh@gfmall-demo.vn',
      phone: '0912345678',
      role: 'buyer',
    });
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 lg:py-14">
      <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-sm font-semibold text-[#1B6B3A]">Tài khoản GF Mall</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#132219]">
            {mode === 'login' ? 'Đăng nhập mua nông sản' : 'Tạo tài khoản mới'}
          </h1>
          {returnAfterAuth === 'checkout' && (
            <p className="mt-2 text-sm text-[#1B6B3A] bg-[#E9F3EC] px-3.5 py-2.5 rounded-lg">
              Đăng nhập xong hệ thống sẽ đưa bạn quay lại ngay bước thanh toán và giữ nguyên giỏ hàng.
            </p>
          )}
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 p-1 bg-[#EFF3EF] rounded-lg">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`min-h-[42px] rounded-md text-sm font-semibold transition-colors ${
              mode === 'login' ? 'bg-white text-[#1B6B3A]' : 'text-[#516358]'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`min-h-[42px] rounded-md text-sm font-semibold transition-colors ${
              mode === 'register' ? 'bg-white text-[#1B6B3A]' : 'text-[#516358]'
            }`}
          >
            Đăng ký
          </button>
        </div>

        {/* Method Toggle */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMethod('phone');
              setError('');
            }}
            className={`flex-1 min-h-[42px] px-3 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-2 ${
              method === 'phone'
                ? 'border-[#1B6B3A] bg-[#F4F9F5] text-[#1B6B3A]'
                : 'border-[#DCE4DC] text-[#516358]'
            }`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Số điện thoại (OTP)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMethod('email');
              setError('');
            }}
            className={`flex-1 min-h-[42px] px-3 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-2 ${
              method === 'email'
                ? 'border-[#1B6B3A] bg-[#F4F9F5] text-[#1B6B3A]'
                : 'border-[#DCE4DC] text-[#516358]'
            }`}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="auth-name" className="block text-sm font-medium text-[#132219] mb-1">
                Họ và tên
              </label>
              <input
                id="auth-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn An"
                className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
              />
            </div>
          )}

          {method === 'phone' ? (
            <>
              <div>
                <label htmlFor="auth-phone" className="block text-sm font-medium text-[#132219] mb-1">
                  Số điện thoại
                </label>
                <div className="flex gap-2">
                  <input
                    id="auth-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="flex-1 h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleSendSimulatedOtp}
                    className="h-11 px-3.5 rounded-lg bg-[#EFF3EF] text-[#132219] text-xs sm:text-sm font-semibold hover:bg-[#DCE4DC] whitespace-nowrap"
                  >
                    Gửi OTP demo
                  </button>
                </div>
              </div>

              {generatedOtp && (
                <div className="p-3.5 rounded-xl bg-[#F4F9F5] border border-[#C1DFC9] text-xs sm:text-sm text-[#14532D] space-y-1">
                  <p className="font-semibold inline-flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                    OTP mô phỏng (không gửi SMS thật):{' '}
                    <span className="font-mono text-base">{generatedOtp}</span>
                  </p>
                  <p className="text-xs text-[#3C4F43]">
                    Mã đã được điền sẵn bên dưới để bạn trải nghiệm nhanh luồng xác thực.
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="auth-otp" className="block text-sm font-medium text-[#132219] mb-1">
                  Mã xác thực OTP (6 chữ số)
                </label>
                <input
                  id="auth-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Nhập mã OTP mô phỏng"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm font-mono tracking-widest"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-[#132219] mb-1">
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@example.com"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>
              <div>
                <label htmlFor="auth-pass" className="block text-sm font-medium text-[#132219] mb-1">
                  Mật khẩu
                </label>
                <input
                  id="auth-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 4 ký tự"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>
            </>
          )}

          {error && <p className="text-sm text-[#B91C1C]">{error}</p>}

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] transition-colors"
          >
            {mode === 'login' ? 'Đăng nhập' : 'Hoàn tất đăng ký'}
          </button>
        </form>

        <div className="pt-5 border-t border-[#EFF3EF] space-y-3">
          <button
            type="button"
            onClick={handleQuickDemoBuyer}
            className="w-full min-h-[46px] px-4 rounded-lg bg-[#F7F9F7] border border-[#C6D4C7] text-[#132219] text-sm font-semibold hover:bg-[#E9F3EC] hover:border-[#1B6B3A] transition-colors inline-flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
            <span>Dùng nhanh tài khoản khách hàng demo (Nguyễn Minh Anh)</span>
          </button>
          <p className="text-xs text-center text-[#516358]">
            Thông tin đăng nhập được lưu cục bộ trên trình duyệt để phục vụ trải nghiệm demo.
          </p>
        </div>
      </div>
    </div>
  );
};
