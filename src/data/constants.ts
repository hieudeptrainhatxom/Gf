import { CategoryId, RegionId, Supplier } from '../types';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'rau-cu',
    name: 'Rau củ tươi',
    shortName: 'Rau củ',
    description: 'Thu hoạch sáng sớm từ cao nguyên và nhà vườn liên kết',
  },
  {
    id: 'trai-cay',
    name: 'Trái cây theo mùa',
    shortName: 'Trái cây',
    description: 'Chín cây tự nhiên, đóng gói chống dập nát',
  },
  {
    id: 'gao-ngu-coc',
    name: 'Gạo & Ngũ cốc',
    shortName: 'Gạo & Hạt',
    description: 'Gạo thơm vụ mới, hạt dinh dưỡng rang mộc nguyên vị',
  },
  {
    id: 'dac-san',
    name: 'Đặc sản địa phương',
    shortName: 'Đặc sản',
    description: 'Mật ong, trà cổ thụ, cà phê và gia vị đặc trưng vùng miền',
  },
  {
    id: 'che-bien',
    name: 'Nông sản chế biến',
    shortName: 'Chế biến',
    description: 'Chế biến truyền thống, bảo quản tự nhiên, tiện dùng',
  },
  {
    id: 'ocop',
    name: 'Sản phẩm OCOP',
    shortName: 'OCOP',
    description: 'Sản phẩm tiêu biểu địa phương (thông tin hạng mẫu demo)',
  },
];

export interface RegionMeta {
  id: RegionId;
  name: string;
  provincesHighlight: string;
}

export const REGIONS: RegionMeta[] = [
  { id: 'mien-bac', name: 'Miền Bắc', provincesHighlight: 'Hà Giang, Hưng Yên, Sơn La' },
  { id: 'mien-trung', name: 'Miền Trung', provincesHighlight: 'Quảng Ngãi, Bình Thuận' },
  { id: 'tay-nguyen', name: 'Tây Nguyên', provincesHighlight: 'Lâm Đồng, Đắk Lắk, Đắk Nông, Gia Lai' },
  { id: 'mien-nam', name: 'Miền Nam', provincesHighlight: 'Tiền Giang, Bến Tre, Sóc Trăng, An Giang' },
];

export const SUPPLIERS: Supplier[] = [
  {
    id: 'sup-dalat',
    name: 'HTX Nông sản Xanh Đà Lạt',
    type: 'Hợp tác xã',
    region: 'tay-nguyen',
    province: 'Lâm Đồng',
    establishedYear: 2018,
    farmerCount: 42,
    description: 'Liên kết 42 hộ nông dân trồng rau củ nhà kính và dâu tây công nghệ tưới nhỏ giọt tại Đà Lạt – Bảo Lộc.',
    demoStandardNote: 'Nhật ký canh tác VietGAP (dữ liệu minh họa demo)',
  },
  {
    id: 'sup-mekong',
    name: 'HTX Trái cây Miệt Vườn Tiền Giang',
    type: 'Hợp tác xã',
    region: 'mien-nam',
    province: 'Tiền Giang',
    establishedYear: 2016,
    farmerCount: 68,
    description: 'Chuyên canh xoài Cát Hòa Lộc, bưởi da xanh Bến Tre và sầu riêng Ri6 thu hoạch đúng độ già trái.',
    demoStandardNote: 'Mã số vùng trồng nội địa (dữ liệu minh họa demo)',
  },
  {
    id: 'sup-soctrang',
    name: 'HTX Lúa Thơm Đồng Bằng Sóc Trăng',
    type: 'Hợp tác xã',
    region: 'mien-nam',
    province: 'Sóc Trăng',
    establishedYear: 2019,
    farmerCount: 115,
    description: 'Canh tác lúa tôm và gạo đặc sản ST25, gạo lứt huyết rồng xay xát theo đơn để giữ cám thơm.',
    demoStandardNote: 'Truy xuất lô xay xát theo vụ (dữ liệu minh họa demo)',
  },
  {
    id: 'sup-taynguyen',
    name: 'Nông trại Cao nguyên Đắk Lắk – Gia Lai',
    type: 'Nhà vườn',
    region: 'tay-nguyen',
    province: 'Đắk Lắk',
    establishedYear: 2017,
    farmerCount: 29,
    description: 'Sản xuất mật ong hoa cà phê nguyên chất, tiêu đen hữu cơ Chư Sê, cà phê Arabica và hạt mắc ca.',
    demoStandardNote: 'Canh tác bền vững vùng bazan (dữ liệu minh họa demo)',
  },
  {
    id: 'sup-hagiang',
    name: 'HTX Đặc sản Vùng Cao & Làng Nghề',
    type: 'Cơ sở đặc sản',
    region: 'mien-bac',
    province: 'Hà Giang',
    establishedYear: 2015,
    farmerCount: 54,
    description: 'Kết nối bà con thu hái trà Shan Tuyết cổ thụ, chế biến tinh bột nghệ Hưng Yên và tỏi đen Lý Sơn.',
    demoStandardNote: 'Hồ sơ sản phẩm OCOP địa phương (dữ liệu minh họa demo)',
  },
  {
    id: 'sup-binhphuoc',
    name: 'Cơ sở Nông sản Làng Nghề Miền Nam',
    type: 'Cơ sở đặc sản',
    region: 'mien-nam',
    province: 'Bình Phước',
    establishedYear: 2020,
    farmerCount: 36,
    description: 'Chế biến hạt điều rang củi, khô cá lóc đồng An Giang và bánh tráng phơi sương Trảng Bàng.',
    demoStandardNote: 'Cơ sở sơ chế vệ sinh an toàn thực phẩm (dữ liệu minh họa demo)',
  },
];

export interface PromoCode {
  code: string;
  description: string;
  type: 'percent' | 'fixed' | 'freeship';
  value: number;
  minOrder: number;
}

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'GFMALL10',
    description: 'Giảm 10% cho đơn từ 150.000đ (tối đa 50.000đ)',
    type: 'percent',
    value: 10,
    minOrder: 150000,
  },
  {
    code: 'NONGSAU20',
    description: 'Giảm trực tiếp 20.000đ cho đơn từ 200.000đ',
    type: 'fixed',
    value: 20000,
    minOrder: 200000,
  },
  {
    code: 'FREESHIP',
    description: 'Miễn phí giao hàng lạnh cho mọi đơn hàng',
    type: 'freeship',
    value: 25000,
    minOrder: 0,
  },
];

export const FREE_SHIPPING_THRESHOLD = 300000;
export const STANDARD_SHIPPING_FEE = 25000;

export const VIETNAM_LOCATIONS: Record<string, Record<string, string[]>> = {
  'TP. Hồ Chí Minh': {
    'Quận 1': ['Phường Bến Nghé', 'Phường Bến Thành', 'Phường Đa Kao', 'Phường Tân Định'],
    'Quận 3': ['Phường Võ Thị Sáu', 'Phường 4', 'Phường 11', 'Phường 14'],
    'Quận Bình Thạnh': ['Phường 1', 'Phường 15', 'Phường 22', 'Phường 25'],
    'TP. Thủ Đức': ['Phường Thảo Điền', 'Phường An Phú', 'Phường Linh Trung', 'Phường Hiệp Bình Chánh'],
  },
  'Hà Nội': {
    'Quận Ba Đình': ['Phường Điện Biên', 'Phường Kim Mã', 'Phường Ngọc Khánh', 'Phường Liễu Giai'],
    'Quận Cầu Giấy': ['Phường Dịch Vọng', 'Phường Nghĩa Tân', 'Phường Trung Hòa', 'Phường Yên Hòa'],
    'Quận Đống Đa': ['Phường Láng Hạ', 'Phường Ô Chợ Dừa', 'Phường Trung Liệt', 'Phường Quang Trung'],
  },
  'Đà Nẵng': {
    'Quận Hải Châu': ['Phường Hải Châu 1', 'Phường Thạch Thang', 'Phường Hòa Thuận Đông'],
    'Quận Sơn Trà': ['Phường An Hải Bắc', 'Phường Phước Mỹ', 'Phường Mân Thái'],
  },
  'Lâm Đồng': {
    'TP. Đà Lạt': ['Phường 1', 'Phường 5', 'Phường 8', 'Xã Xuân Thọ'],
    'TP. Bảo Lộc': ['Phường 1', 'Phường Lộc Sơn', 'Xã Đam B’ri'],
  },
  'Cần Thơ': {
    'Quận Ninh Kiều': ['Phường Tân An', 'Phường Xuân Khánh', 'Phường An Hòa'],
    'Quận Cái Răng': ['Phường Lê Bình', 'Phường Hưng Phú', 'Phường Thường Thạnh'],
  },
};

export interface FaqItem {
  id: string;
  group: 'Đặt hàng' | 'Thanh toán' | 'Bảo quản' | 'Giao hàng' | 'Đổi trả';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    group: 'Đặt hàng',
    question: 'Tôi có cần tạo tài khoản trước khi xem và thêm sản phẩm vào giỏ không?',
    answer:
      'Bạn có thể thoải mái tìm kiếm, xem thông tin truy xuất nguồn gốc và thêm nông sản vào giỏ hàng mà không cần đăng nhập. Khi tiến hành đặt hàng, hệ thống sẽ mời bạn đăng nhập hoặc đăng ký nhanh để lưu địa chỉ và theo dõi trạng thái giao nhận.',
  },
  {
    id: 'faq-2',
    group: 'Đặt hàng',
    question: 'Làm sao biết sản phẩm có nguồn gốc từ nhà vườn nào?',
    answer:
      'Mỗi sản phẩm trên GF Mall đều ghi rõ tên hợp tác xã hoặc nhà vườn, vùng xuất xứ, ngày thu hoạch và khu vực Truy xuất nguồn gốc gồm 6 bước từ vùng trồng đến vận chuyển. Lưu ý: các chứng nhận và mã QR trong bản demo này là dữ liệu minh họa.',
  },
  {
    id: 'faq-3',
    group: 'Thanh toán',
    question: 'GF Mall hỗ trợ những hình thức thanh toán nào?',
    answer:
      'Hiện tại bản demo hỗ trợ 3 phương thức: Thanh toán tiền mặt khi nhận hàng (COD), Chuyển khoản ngân hàng bằng mã QR minh họa, và Ví điện tử/Cổng thanh toán ở chế độ demo. Ứng dụng không thu thập số thẻ thật hay thực hiện trừ tiền thật.',
  },
  {
    id: 'faq-4',
    group: 'Thanh toán',
    question: 'Có mã giảm giá nào để tôi dùng thử khi đặt hàng không?',
    answer:
      'Bạn có thể nhập mã GFMALL10 (giảm 10% cho đơn từ 150.000đ), NONGSAU20 (giảm 20.000đ cho đơn từ 200.000đ) hoặc FREESHIP (miễn phí giao hàng) ngay tại trang thanh toán.',
  },
  {
    id: 'faq-5',
    group: 'Giao hàng',
    question: 'Hàng tươi sống như rau củ, trái cây được đóng gói và giao ra sao?',
    answer:
      'Rau củ và trái cây được sơ chế, phân loại tại hợp tác xã, lót giấy thấm hút ẩm và đóng trong thùng thoáng khí kèm túi giữ mát chuyên dụng. Đơn từ 300.000đ trở lên được miễn phí vận chuyển tiêu chuẩn.',
  },
  {
    id: 'faq-6',
    group: 'Giao hàng',
    question: 'Tôi theo dõi tiến độ đơn hàng bằng cách nào?',
    answer:
      'Sau khi đặt hàng, bạn vào mục Tài khoản → Đơn hàng của tôi để xem hành trình chi tiết qua 7 trạng thái: Đặt hàng, Xác nhận, Chuẩn bị hàng, Bàn giao vận chuyển, Đang giao, Đã giao và Hoàn tất.',
  },
  {
    id: 'faq-7',
    group: 'Bảo quản',
    question: 'Cách bảo quản rau củ và trái cây sau khi nhận hàng?',
    answer:
      'Với rau ăn lá và cà chua bi, hãy giữ khô ráo trong hộp có lót khăn giấy ở ngăn mát tủ lạnh (4–8°C). Với bơ sáp 034 hoặc xoài còn ương, để nơi thoáng mát ở nhiệt độ phòng đến khi chín mềm rồi mới cho vào ngăn mát.',
  },
  {
    id: 'faq-8',
    group: 'Đổi trả',
    question: 'Nếu nông sản bị dập nát hoặc giao thiếu thì xử lý thế nào?',
    answer:
      'Bạn vui lòng kiểm tra hàng khi nhận hoặc chụp ảnh trong vòng 24 giờ sau khi đơn chuyển sang trạng thái Đã giao. Tại trang chi tiết đơn hàng, nhấn nút "Yêu cầu hỗ trợ" để đội ngũ GF Mall hỗ trợ đổi bù hoặc hoàn tiền minh bạch.',
  },
];

export function formatCurrency(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(Math.round(amount))}đ`;
}
