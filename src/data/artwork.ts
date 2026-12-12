// Generated high-resolution editorial photographs
export const GENERATED_PHOTOS = {
  heroFarm: '/src/assets/images/hero_green_farm_1797058120161.jpg',
  coopPacking: '/src/assets/images/coop_packing_farm_1797058117938.jpg',
  dalatTomatoes: '/src/assets/images/prod_dalat_tomatoes_1797058121354.jpg',
  st25Rice: '/src/assets/images/prod_st25_rice_1797058119416.jpg',
  hoaLocMango: '/src/assets/images/prod_hoa_loc_mango_1797058121951.jpg',
  daklakHoney: '/src/assets/images/prod_daklak_honey_1797058120081.jpg',
} as const;

function svgToDataUrl(svg: string): string {
  const compact = svg.replace(/\s+/g, ' ').trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(compact)}`;
}

// Shared editorial studio backdrop wrapper for cohesive 4:3 agricultural product cards
function studioCanvas(
  bgTop: string,
  bgBottom: string,
  surface: string,
  innerArtwork: string,
  shadowCx = 200,
  shadowRx = 105
): string {
  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}" />
          <stop offset="100%" stop-color="${bgBottom}" />
        </linearGradient>
        <linearGradient id="surf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${surface}" />
          <stop offset="100%" stop-color="${bgBottom}" />
        </linearGradient>
        <radialGradient id="softShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#132219" stop-opacity="0.18" />
          <stop offset="70%" stop-color="#132219" stop-opacity="0.06" />
          <stop offset="100%" stop-color="#132219" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg)" />
      <path d="M0 218 L400 202 L400 300 L0 300 Z" fill="url(#surf)" />
      <line x1="0" y1="218" x2="400" y2="202" stroke="#132219" stroke-opacity="0.05" stroke-width="1" />
      <ellipse cx="${shadowCx}" cy="238" rx="${shadowRx}" ry="22" fill="url(#softShadow)" />
      ${innerArtwork}
    </svg>
  `);
}

// 16 bespoke, individually crafted botanical & agricultural editorial artworks
export const PRODUCT_ARTWORK = {
  // 1. Cải bó xôi Baby Đà Lạt
  spinach: studioCanvas(
    '#EFF4F0',
    '#E2EAE3',
    '#DDE6DE',
    `
      <g transform="translate(200 158)">
        <path d="M-8 66 C-12 22 -6 -22 0 -64" stroke="#3A7D44" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M-2 66 C-40 24 -76 -10 -78 -52 C-42 -58 -8 -20 -2 48 Z" fill="#2A6B3B" stroke="#1E522B" stroke-width="1.5"/>
        <path d="M4 66 C44 26 84 -6 88 -50 C52 -56 14 -18 4 48 Z" fill="#2F7A42" stroke="#1E522B" stroke-width="1.5"/>
        <path d="M-6 58 C-56 44 -92 14 -96 -14 C-58 -24 -22 4 -6 46 Z" fill="#3B8C4F" stroke="#225E31" stroke-width="1.5"/>
        <path d="M8 58 C58 46 96 14 100 -16 C64 -26 24 4 8 46 Z" fill="#368449" stroke="#225E31" stroke-width="1.5"/>
        <path d="M0 54 C-28 8 -38 -48 -10 -86 C16 -86 30 -32 0 54 Z" fill="#469D59" stroke="#236634" stroke-width="1.5"/>
        <path d="M0 44 L-4 -66 M-4 -10 L-22 -28 M-2 -26 L18 -44 M-28 24 L-64 -26 M26 24 L66 -24" stroke="#8AD096" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
        <rect x="-26" y="42" width="52" height="14" rx="4" fill="#C99A5B" stroke="#9B6E36" stroke-width="1.2"/>
        <line x1="-26" y1="49" x2="26" y2="49" stroke="#8C602B" stroke-width="1" stroke-dasharray="3 2"/>
      </g>
    `
  ),

  // 2. Bơ sáp 034 Bảo Lộc
  avocado034: studioCanvas(
    '#F2F5F0',
    '#E4EBE2',
    '#DCE4DA',
    `
      <g transform="translate(152 154) rotate(-14)">
        <path d="M0 -84 C26 -84 48 -18 48 30 C48 64 28 84 0 84 C-28 84 -48 64 -48 30 C-48 -18 -26 -84 0 -84 Z" fill="#23542B" stroke="#16381C" stroke-width="2"/>
        <path d="M-16 -54 C-26 -14 -28 32 -14 62" stroke="#4D8B55" stroke-width="6" stroke-linecap="round" opacity="0.45" fill="none"/>
        <ellipse cx="0" cy="-84" rx="7" ry="4" fill="#6E4E2E"/>
      </g>
      <g transform="translate(242 162) rotate(12)">
        <path d="M0 -78 C24 -78 46 -16 46 28 C46 60 26 78 0 78 C-26 78 -46 60 -46 28 C-46 -16 -24 -78 0 -78 Z" fill="#265A2E" stroke="#16381C" stroke-width="2"/>
        <path d="M0 -68 C19 -68 38 -14 38 26 C38 52 22 68 0 68 C-22 68 -38 52 -38 26 C-38 -14 -19 -68 0 -68 Z" fill="#D5E37B"/>
        <path d="M0 -56 C14 -56 29 -10 29 24 C29 45 16 58 0 58 C-16 58 -29 45 -29 24 C-29 -10 -14 -56 0 -56 Z" fill="#F2E48C"/>
        <ellipse cx="0" cy="24" rx="18" ry="22" fill="#7D4927" stroke="#5A3218" stroke-width="1.5"/>
        <ellipse cx="-5" cy="17" rx="5" ry="7" fill="#A66B42" opacity="0.55"/>
      </g>
    `
  ),

  // 3. Khoai lang mật Tà Nung
  sweetPotato: studioCanvas(
    '#F5F2EE',
    '#EAE3DC',
    '#E2D9D0',
    `
      <g transform="translate(196 168)">
        <path d="M-108 14 C-86 -26 -18 -40 42 -24 C78 -14 106 2 114 16 C96 42 36 52 -24 44 C-72 38 -96 28 -108 14 Z" fill="#9E3B3E" stroke="#6E2225" stroke-width="2"/>
        <path d="M-76 6 C-38 -16 14 -20 64 -4" stroke="#C56265" stroke-width="4" stroke-linecap="round" opacity="0.45" fill="none"/>
        <g transform="translate(56 24) rotate(8)">
          <ellipse cx="0" cy="0" rx="44" ry="30" fill="#A63F42" stroke="#6E2225" stroke-width="2"/>
          <ellipse cx="0" cy="0" rx="37" ry="24" fill="#F59E2D"/>
          <ellipse cx="0" cy="0" rx="28" ry="17" fill="#FBB94C" opacity="0.8"/>
          <circle cx="-10" cy="-4" r="2.2" fill="#E07A12" opacity="0.5"/>
          <circle cx="12" cy="5" r="2" fill="#E07A12" opacity="0.5"/>
        </g>
        <path d="M-64 -18 C-78 -44 -52 -66 -26 -54 C-40 -38 -48 -24 -64 -18 Z" fill="#3D7F49"/>
      </g>
    `
  ),

  // 4. Bưởi da xanh Bến Tre
  pomelo: studioCanvas(
    '#EEF4EE',
    '#E0EADF',
    '#D8E3D7',
    `
      <g transform="translate(154 156)">
        <path d="M0 -72 C36 -70 68 -36 68 6 C68 48 38 74 0 74 C-38 74 -68 48 -68 6 C-68 -36 -36 -70 0 -72 Z" fill="#529B47" stroke="#316829" stroke-width="2"/>
        <path d="M-24 -44 C-44 -20 -46 22 -28 46" stroke="#8AD07E" stroke-width="7" stroke-linecap="round" opacity="0.45" fill="none"/>
        <path d="M2 -72 C14 -92 48 -98 62 -82 C44 -68 20 -66 2 -72 Z" fill="#2E7437" stroke="#1E5225" stroke-width="1.5"/>
      </g>
      <g transform="translate(254 176) rotate(14)">
        <circle cx="0" cy="0" r="52" fill="#5CA44F" stroke="#316829" stroke-width="2"/>
        <circle cx="0" cy="0" r="44" fill="#F6F7EE"/>
        <circle cx="0" cy="0" r="36" fill="#E66471"/>
        <g stroke="#F8E2E4" stroke-width="2.2">
          <line x1="0" y1="-36" x2="0" y2="36"/>
          <line x1="-36" y1="0" x2="36" y2="0"/>
          <line x1="-25" y1="-25" x2="25" y2="25"/>
          <line x1="25" y1="-25" x2="-25" y2="25"/>
        </g>
        <circle cx="0" cy="0" r="5" fill="#F8ECEC"/>
      </g>
    `
  ),

  // 5. Thanh long ruột đỏ Bình Thuận
  dragonFruit: studioCanvas(
    '#F5EFF2',
    '#EAE0E5',
    '#E2D6DC',
    `
      <g transform="translate(148 156) rotate(-10)">
        <ellipse cx="0" cy="0" rx="52" ry="66" fill="#C9245B" stroke="#8C123B" stroke-width="2"/>
        <path d="M-38 -32 C-58 -48 -52 -74 -34 -62 C-24 -52 -24 -36 -38 -32 Z" fill="#5D9E42"/>
        <path d="M36 -36 C56 -56 54 -76 34 -64 C24 -54 22 -38 36 -36 Z" fill="#5D9E42"/>
        <path d="M0 -64 C-10 -86 12 -92 14 -68 Z" fill="#5D9E42"/>
        <path d="M-46 10 C-66 4 -66 -12 -46 -6 Z" fill="#6BB04E"/>
        <path d="M46 14 C68 8 68 -10 46 -4 Z" fill="#6BB04E"/>
      </g>
      <g transform="translate(248 172) rotate(12)">
        <ellipse cx="0" cy="0" rx="46" ry="56" fill="#D42A63" stroke="#8C123B" stroke-width="2"/>
        <ellipse cx="0" cy="0" rx="38" ry="48" fill="#A6144C"/>
        <g fill="#1F1218">
          <circle cx="-14" cy="-22" r="1.8"/><circle cx="12" cy="-24" r="1.8"/><circle cx="0" cy="-12" r="1.8"/>
          <circle cx="-18" cy="2" r="1.8"/><circle cx="16" cy="-2" r="1.8"/><circle cx="-6" cy="14" r="1.8"/>
          <circle cx="10" cy="18" r="1.8"/><circle cx="-14" cy="26" r="1.8"/><circle cx="2" cy="30" r="1.8"/>
          <circle cx="4" cy="4" r="1.8"/><circle cx="-8" cy="-4" r="1.8"/><circle cx="20" cy="12" r="1.8"/>
        </g>
      </g>
    `
  ),

  // 6. Dâu tây giống Nhật Đà Lạt
  strawberries: studioCanvas(
    '#F6F1F1',
    '#ECE3E3',
    '#E5DADA',
    `
      <g transform="translate(200 176)">
        <path d="M-86 14 L86 14 L72 56 L-72 56 Z" fill="#D8B68A" stroke="#9B7748" stroke-width="2"/>
        <line x1="-82" y1="28" x2="82" y2="28" stroke="#A78252" stroke-width="1.5"/>
        <line x1="-77" y1="42" x2="77" y2="42" stroke="#A78252" stroke-width="1.5"/>
        <g transform="translate(-44 -14) rotate(-12)">
          <path d="M0 -34 C22 -34 32 -12 24 14 C16 32 6 38 0 38 C-6 38 -16 32 -24 14 C-32 -12 -22 -34 0 -34 Z" fill="#D62839" stroke="#961623" stroke-width="1.8"/>
          <path d="M-16 -30 L0 -42 L16 -30 L6 -26 L0 -32 L-6 -26 Z" fill="#327A3E"/>
          <g fill="#FDE08D"><circle cx="-10" cy="-12" r="1.6"/><circle cx="8" cy="-10" r="1.6"/><circle cx="0" cy="2" r="1.6"/><circle cx="-8" cy="14" r="1.6"/><circle cx="9" cy="12" r="1.6"/></g>
        </g>
        <g transform="translate(42 -10) rotate(14)">
          <path d="M0 -34 C22 -34 32 -12 24 14 C16 32 6 38 0 38 C-6 38 -16 32 -24 14 C-32 -12 -22 -34 0 -34 Z" fill="#C92232" stroke="#961623" stroke-width="1.8"/>
          <path d="M-16 -30 L0 -42 L16 -30 L6 -26 L0 -32 L-6 -26 Z" fill="#2B6E36"/>
          <g fill="#FDE08D"><circle cx="-10" cy="-12" r="1.6"/><circle cx="8" cy="-10" r="1.6"/><circle cx="0" cy="4" r="1.6"/><circle cx="-7" cy="16" r="1.6"/><circle cx="8" cy="14" r="1.6"/></g>
        </g>
        <g transform="translate(0 -24)">
          <path d="M0 -40 C26 -40 38 -14 28 16 C18 36 8 44 0 44 C-8 44 -18 36 -28 16 C-38 -14 -26 -40 0 -40 Z" fill="#E63142" stroke="#961623" stroke-width="1.8"/>
          <path d="M-20 -36 L0 -50 L20 -36 L8 -30 L0 -38 L-8 -30 Z" fill="#3C8D4A"/>
          <g fill="#FDE68A"><circle cx="-12" cy="-14" r="1.8"/><circle cx="11" cy="-14" r="1.8"/><circle cx="0" cy="-2" r="1.8"/><circle cx="-11" cy="12" r="1.8"/><circle cx="11" cy="12" r="1.8"/><circle cx="0" cy="24" r="1.8"/></g>
        </g>
      </g>
    `
  ),

  // 7. Sầu riêng Ri6 Vĩnh Long
  durianRi6: studioCanvas(
    '#F4F4EC',
    '#E8E7D8',
    '#E0DFCE',
    `
      <g transform="translate(148 158)">
        <polygon points="0,-78 18,-66 38,-68 48,-48 64,-38 62,-16 74,4 62,24 64,46 46,56 34,72 14,68 0,78 -14,68 -34,72 -46,56 -64,46 -62,24 -74,4 -62,-16 -64,-38 -48,-48 -38,-68 -18,-66" fill="#6F8C3B" stroke="#465C21" stroke-width="2"/>
        <ellipse cx="0" cy="2" rx="46" ry="54" fill="#7D9C44" opacity="0.7"/>
        <rect x="-5" y="-92" width="10" height="18" rx="3" fill="#6D5031"/>
      </g>
      <g transform="translate(256 178)">
        <ellipse cx="0" cy="22" rx="58" ry="18" fill="#E8DFC8" stroke="#C5B99A" stroke-width="1.5"/>
        <path d="M-38 14 C-42 -12 -18 -26 6 -20 C24 -16 32 4 22 20 C8 26 -24 26 -38 14 Z" fill="#F4C430" stroke="#C99614" stroke-width="1.8"/>
        <path d="M-4 18 C0 -6 24 -16 44 -6 C54 4 48 22 30 26 C14 28 2 24 -4 18 Z" fill="#F8D24C" stroke="#C99614" stroke-width="1.8"/>
        <path d="M-22 -2 C-8 -10 8 -8 14 2" stroke="#FFF4B8" stroke-width="3.5" stroke-linecap="round" opacity="0.7" fill="none"/>
      </g>
    `
  ),

  // 8. Gạo lứt huyết rồng Đồng Tháp
  redRice: studioCanvas(
    '#F5F1EE',
    '#EAE3DE',
    '#E2D9D2',
    `
      <g transform="translate(200 176)">
        <ellipse cx="0" cy="-16" rx="74" ry="30" fill="#8A3330"/>
        <path d="M-66 -14 C-52 -46 52 -46 66 -14 Z" fill="#9E3C38"/>
        <g fill="#C9645B" opacity="0.8">
          <ellipse cx="-28" cy="-26" rx="5" ry="2" transform="rotate(-18 -28 -26)"/>
          <ellipse cx="-4" cy="-32" rx="5" ry="2" transform="rotate(10 -4 -32)"/>
          <ellipse cx="22" cy="-25" rx="5" ry="2" transform="rotate(-12 22 -25)"/>
          <ellipse cx="-14" cy="-16" rx="5" ry="2" transform="rotate(15 -14 -16)"/>
          <ellipse cx="14" cy="-14" rx="5" ry="2" transform="rotate(-22 14 -14)"/>
          <ellipse cx="34" cy="-16" rx="5" ry="2" transform="rotate(20 34 -16)"/>
        </g>
        <path d="M-78 -16 C-78 36 -44 58 0 58 C44 58 78 36 78 -16 Z" fill="#EAE6DF" stroke="#B7B0A4" stroke-width="2"/>
        <ellipse cx="0" cy="56" rx="34" ry="8" fill="#D5CFC5"/>
        <path d="M74 22 C96 -14 114 -56 126 -86" stroke="#C69A42" stroke-width="2.5" fill="none"/>
        <g fill="#D8AD50">
          <ellipse cx="102" cy="-34" rx="7" ry="3" transform="rotate(-35 102 -34)"/>
          <ellipse cx="112" cy="-54" rx="7" ry="3" transform="rotate(-35 112 -54)"/>
          <ellipse cx="122" cy="-72" rx="7" ry="3" transform="rotate(-35 122 -72)"/>
        </g>
      </g>
    `
  ),

  // 9. Hạt điều rang củi Bình Phước
  cashew: studioCanvas(
    '#F5F2EC',
    '#EAE4D9',
    '#E2DACE',
    `
      <g transform="translate(200 174)">
        <ellipse cx="0" cy="16" rx="92" ry="38" fill="#B6834D" stroke="#855A2E" stroke-width="2"/>
        <ellipse cx="0" cy="10" rx="82" ry="30" fill="#CFA06A"/>
        <g fill="#E5B974" stroke="#A87434" stroke-width="1.6">
          <path d="M-48 8 C-54 -14 -26 -24 -12 -10 C-4 -2 -14 8 -20 12 C-28 18 -44 20 -48 8 Z"/>
          <path d="M-16 18 C-22 -4 6 -16 22 -2 C30 6 20 16 14 20 C6 26 -10 28 -16 18 Z"/>
          <path d="M20 4 C14 -18 42 -28 56 -14 C64 -6 54 6 46 10 C38 14 24 16 20 4 Z"/>
          <path d="M-26 -14 C-28 -32 0 -38 12 -24 C18 -18 10 -8 2 -6 C-8 -2 -24 -2 -26 -14 Z"/>
          <path d="M-64 16 C-66 0 -46 -6 -36 4 C-30 10 -36 22 -46 24 C-54 26 -62 24 -64 16 Z"/>
        </g>
        <path d="M-38 -2 C-34 -8 -24 -10 -20 -6" stroke="#F8E2B4" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M-6 6 C0 0 10 -2 14 4" stroke="#F8E2B4" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M30 -6 C36 -12 46 -14 50 -8" stroke="#F8E2B4" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </g>
    `
  ),

  // 10. Mắc ca sấy nứt vỏ Đắk Nông
  macadamia: studioCanvas(
    '#F4F2EE',
    '#E8E4DC',
    '#DFD9CF',
    `
      <g transform="translate(154 166)">
        <circle cx="0" cy="0" r="44" fill="#6F4423" stroke="#4A2B14" stroke-width="2"/>
        <path d="M-24 -36 L4 4 L28 32" stroke="#2D1708" stroke-width="3.5" fill="none"/>
        <circle cx="-14" cy="-14" r="10" fill="#9A6840" opacity="0.4"/>
      </g>
      <g transform="translate(244 174)">
        <circle cx="0" cy="0" r="40" fill="#7D4E2A" stroke="#4A2B14" stroke-width="2"/>
        <circle cx="0" cy="0" r="28" fill="#F4E7C8" stroke="#D2BE94" stroke-width="1.8"/>
        <circle cx="-8" cy="-8" r="7" fill="#FFF8E8" opacity="0.7"/>
      </g>
      <g transform="translate(202 114)">
        <circle cx="0" cy="0" r="26" fill="#F2E3BE" stroke="#C9B382" stroke-width="1.8"/>
        <path d="M-12 -8 C-6 -14 6 -14 12 -8" stroke="#FFF9EB" stroke-width="3" stroke-linecap="round" fill="none"/>
      </g>
    `
  ),

  // 11. Trà Shan Tuyết cổ thụ Hà Giang
  shanTuyetTea: studioCanvas(
    '#EEF3EE',
    '#E0E9E1',
    '#D7E2D8',
    `
      <g transform="translate(164 164)">
        <path d="M-48 4 C-48 -28 -26 -46 0 -46 C26 -46 48 -28 48 4 C48 34 26 48 0 48 C-26 48 -48 34 -48 4 Z" fill="#3B4F43" stroke="#223128" stroke-width="2"/>
        <ellipse cx="0" cy="-42" rx="24" ry="8" fill="#4D6657" stroke="#223128" stroke-width="1.5"/>
        <circle cx="0" cy="-52" r="6" fill="#4D6657" stroke="#223128" stroke-width="1.5"/>
        <path d="M46 -8 C66 -12 72 16 46 22" fill="none" stroke="#3B4F43" stroke-width="7" stroke-linecap="round"/>
        <path d="M-46 -4 L-72 -20 L-66 -30 L-42 -18 Z" fill="#3B4F43"/>
      </g>
      <g transform="translate(262 186)">
        <path d="M-28 -12 L28 -12 C28 18 16 32 0 32 C-16 32 -28 18 -28 -12 Z" fill="#ECEAE2" stroke="#B7B3A6" stroke-width="1.8"/>
        <ellipse cx="0" cy="-12" rx="28" ry="8" fill="#C9A238"/>
        <path d="M-44 -54 C-22 -72 6 -66 16 -46 C-4 -38 -28 -42 -44 -54 Z" fill="#478752" stroke="#275730" stroke-width="1.4"/>
        <path d="M12 -46 C28 -68 56 -64 62 -44 C44 -34 24 -36 12 -46 Z" fill="#5CA066" stroke="#275730" stroke-width="1.4"/>
      </g>
    `
  ),

  // 12. Cà phê Arabica Cầu Đất rang mộc
  arabicaCoffee: studioCanvas(
    '#F4F0EC',
    '#E8E0D8',
    '#DFD5CB',
    `
      <g transform="translate(174 156)">
        <path d="M-54 -66 L54 -66 L62 64 L-62 64 Z" fill="#D5B895" stroke="#9B7A54" stroke-width="2"/>
        <path d="M-54 -66 L-44 -82 L44 -82 L54 -66 Z" fill="#C4A47E" stroke="#9B7A54" stroke-width="1.8"/>
        <rect x="-34" y="-32" width="68" height="58" rx="4" fill="#F9F6F0" stroke="#B99C7A" stroke-width="1.2"/>
        <circle cx="0" cy="-6" r="14" fill="#1B6B3A"/>
        <path d="M0 -15 C4 -6 -4 2 0 8" stroke="#F9F6F0" stroke-width="2" fill="none"/>
        <line x1="-22" y1="16" x2="22" y2="16" stroke="#516358" stroke-width="2"/>
      </g>
      <g transform="translate(262 198)">
        <g transform="translate(-14 0) rotate(-24)">
          <ellipse cx="0" cy="0" rx="16" ry="22" fill="#4A2B18" stroke="#2D180C" stroke-width="1.6"/>
          <path d="M0 -18 C5 -6 -5 6 0 18" stroke="#241208" stroke-width="2.4" fill="none"/>
        </g>
        <g transform="translate(22 8) rotate(32)">
          <ellipse cx="0" cy="0" rx="16" ry="22" fill="#59351E" stroke="#2D180C" stroke-width="1.6"/>
          <path d="M0 -18 C5 -6 -5 6 0 18" stroke="#241208" stroke-width="2.4" fill="none"/>
        </g>
        <g transform="translate(6 -26) rotate(8)">
          <ellipse cx="0" cy="0" rx="14" ry="19" fill="#3D2212" stroke="#241208" stroke-width="1.6"/>
          <path d="M0 -15 C4 -5 -4 5 0 15" stroke="#1C0E06" stroke-width="2.2" fill="none"/>
        </g>
      </g>
    `
  ),

  // 13. Tiêu đen hữu cơ Chư Sê
  blackPepper: studioCanvas(
    '#F1F2EF',
    '#E3E6E0',
    '#DAE0D6',
    `
      <g transform="translate(196 172)">
        <path d="M-66 -12 L66 -12 L52 46 C46 58 26 64 0 64 C-26 64 -46 58 -52 46 Z" fill="#5D645E" stroke="#39403A" stroke-width="2"/>
        <ellipse cx="0" cy="-12" rx="66" ry="18" fill="#777F78" stroke="#39403A" stroke-width="1.8"/>
        <g fill="#262A27">
          <circle cx="-32" cy="-14" r="7"/><circle cx="-16" cy="-20" r="7.5"/><circle cx="2" cy="-22" r="7.5"/>
          <circle cx="20" cy="-18" r="7.5"/><circle cx="36" cy="-12" r="7"/><circle cx="-20" cy="-8" r="7"/>
          <circle cx="-2" cy="-10" r="7.5"/><circle cx="16" cy="-8" r="7"/><circle cx="-8" cy="-28" r="6.5"/>
          <circle cx="10" cy="-27" r="6.5"/>
        </g>
        <g fill="#5C635E" opacity="0.6">
          <circle cx="-18" cy="-22" r="2"/><circle cx="0" cy="-24" r="2"/><circle cx="18" cy="-20" r="2"/><circle cx="-4" cy="-12" r="2"/>
        </g>
        <path d="M36 -26 L74 -72 C80 -78 90 -70 84 -62 L46 -18 Z" fill="#8C6D46" stroke="#5E462A" stroke-width="1.8"/>
      </g>
    `
  ),

  // 14. Khô cá lóc đồng An Giang
  driedSnakehead: studioCanvas(
    '#F5F1EB',
    '#EAE3D8',
    '#E0D7C9',
    `
      <g transform="translate(200 168)">
        <ellipse cx="0" cy="10" rx="108" ry="62" fill="#D5B27C" stroke="#9B7542" stroke-width="2.5"/>
        <ellipse cx="0" cy="10" rx="96" ry="52" fill="#E3C492" stroke="#B58E58" stroke-width="1.5" stroke-dasharray="6 4"/>
        <g transform="translate(-14 -10) rotate(-8)">
          <path d="M-64 0 C-36 -22 24 -22 58 0 C24 22 -36 22 -64 0 Z" fill="#B86B35" stroke="#7A4119" stroke-width="1.8"/>
          <path d="M54 0 L74 -14 L70 0 L74 14 Z" fill="#A35A28" stroke="#7A4119" stroke-width="1.4"/>
          <path d="M-38 0 L38 0 M-22 -10 L-12 10 M0 -12 L10 12 M22 -10 L30 10" stroke="#7A4119" stroke-width="1.4" opacity="0.65"/>
        </g>
        <g transform="translate(14 26) rotate(6)">
          <path d="M-58 0 C-30 -20 22 -20 52 0 C22 20 -30 20 -58 0 Z" fill="#C4773D" stroke="#7A4119" stroke-width="1.8"/>
          <path d="M48 0 L66 -12 L62 0 L66 12 Z" fill="#A35A28" stroke="#7A4119" stroke-width="1.4"/>
          <path d="M-34 0 L34 0 M-18 -9 L-10 9 M4 -10 L12 10 M24 -8 L30 8" stroke="#7A4119" stroke-width="1.4" opacity="0.65"/>
        </g>
        <circle cx="-66" cy="24" r="5" fill="#C92A2A"/>
        <circle cx="-54" cy="30" r="4.5" fill="#C92A2A"/>
      </g>
    `
  ),

  // 15. Bánh tráng phơi sương Trảng Bàng
  ricePaper: studioCanvas(
    '#F5F4F0',
    '#EBE8E0',
    '#E2DED4',
    `
      <g transform="translate(200 174)">
        <ellipse cx="0" cy="26" rx="94" ry="34" fill="#D9BD8E" stroke="#A78856" stroke-width="2"/>
        <ellipse cx="-14" cy="6" rx="76" ry="26" fill="#FAF8F2" stroke="#D8D2C5" stroke-width="1.6"/>
        <ellipse cx="10" cy="-6" rx="76" ry="26" fill="#FFFFFF" stroke="#DCD7CB" stroke-width="1.6"/>
        <ellipse cx="-2" cy="-18" rx="76" ry="26" fill="#FCFBF7" stroke="#D5CFC1" stroke-width="1.6"/>
        <g stroke="#E6E1D5" stroke-width="1" opacity="0.8">
          <line x1="-58" y1="-18" x2="54" y2="-18"/>
          <line x1="-44" y1="-28" x2="40" y2="-8"/>
          <line x1="-44" y1="-8" x2="40" y2="-28"/>
        </g>
        <circle cx="58" cy="26" r="14" fill="#C44D29" stroke="#8C3116" stroke-width="1.5"/>
        <circle cx="58" cy="24" r="10" fill="#DE643B"/>
      </g>
    `
  ),

  // 16. Tỏi đen cô đơn Lý Sơn (OCOP)
  blackGarlic: studioCanvas(
    '#F2F2F0',
    '#E6E6E2',
    '#DDDCD6',
    `
      <g transform="translate(152 162)">
        <path d="M0 -62 C8 -38 42 -26 42 12 C42 42 22 56 0 56 C-22 56 -42 42 -42 12 C-42 -26 -8 -38 0 -62 Z" fill="#F2EFE8" stroke="#BEB7A8" stroke-width="2"/>
        <path d="M0 -44 C-14 -16 -18 24 -12 52 M0 -44 C14 -16 18 24 12 52" stroke="#D1C9B8" stroke-width="1.8" fill="none"/>
      </g>
      <g transform="translate(248 176)">
        <path d="M0 -48 C20 -36 38 -12 36 16 C34 40 18 52 0 52 C-18 52 -34 40 -36 16 C-38 -12 -20 -36 0 -48 Z" fill="#231E1D" stroke="#0F0D0C" stroke-width="2"/>
        <path d="M-12 -18 C-18 0 -16 20 -8 32" stroke="#5C524F" stroke-width="5" stroke-linecap="round" opacity="0.65" fill="none"/>
      </g>
    `
  ),

  // 17. Tinh bột nghệ vàng Hưng Yên (OCOP)
  turmericPowder: studioCanvas(
    '#F6F3EA',
    '#ECE6D5',
    '#E4DCC8',
    `
      <g transform="translate(162 158)">
        <rect x="-42" y="-44" width="84" height="96" rx="14" fill="#F2A91D" stroke="#B87609" stroke-width="2"/>
        <rect x="-34" y="-58" width="68" height="16" rx="5" fill="#B5834B" stroke="#7E5629" stroke-width="1.8"/>
        <rect x="-32" y="-14" width="64" height="42" rx="4" fill="#FCFBF7" stroke="#D9C598" stroke-width="1.2"/>
        <line x1="-20" y1="2" x2="20" y2="2" stroke="#1B6B3A" stroke-width="3" stroke-linecap="round"/>
        <line x1="-14" y1="14" x2="14" y2="14" stroke="#8C6D46" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g transform="translate(256 196)">
        <path d="M-46 12 C-34 -18 16 -24 44 12 Z" fill="#F5B21B" stroke="#C8870A" stroke-width="1.5"/>
        <ellipse cx="-24" cy="24" rx="22" ry="10" transform="rotate(-14 -24 24)" fill="#D97B18" stroke="#965008" stroke-width="1.6"/>
        <circle cx="-4" cy="26" r="10" fill="#F7A71C" stroke="#965008" stroke-width="1.6"/>
      </g>
    `
  ),
} as const;

// Supplementary scene artworks for product detail gallery slides (so every product has 3 rich views)
export const GALLERY_SCENES = {
  traceabilityCard: (regionName: string, lotCode: string) =>
    svgToDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600">
        <rect width="400" height="300" fill="#EFF4F0"/>
        <rect x="34" y="28" width="332" height="244" rx="16" fill="#FFFFFF" stroke="#D5E0D7" stroke-width="2"/>
        <path d="M34 94 L366 94" stroke="#E6EDE7" stroke-width="1.5"/>
        <circle cx="72" cy="61" r="18" fill="#E9F3EC"/>
        <path d="M65 62 L70 67 L80 55" stroke="#1B6B3A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="102" y="57" font-family="sans-serif" font-size="14" font-weight="700" fill="#132219">Tem truy xuất mẫu GF Mall</text>
        <text x="102" y="76" font-family="monospace" font-size="12" fill="#516358">Mã lô: ${lotCode}</text>
        <text x="58" y="132" font-family="sans-serif" font-size="13" font-weight="600" fill="#1B6B3A">Vùng trồng: ${regionName}</text>
        <text x="58" y="158" font-family="sans-serif" font-size="12" fill="#516358">• Quy trình chăm sóc &amp; thu hoạch ghi nhật ký</text>
        <text x="58" y="182" font-family="sans-serif" font-size="12" fill="#516358">• Đóng gói bảo ôn chuẩn hàng nông sản tươi</text>
        <text x="58" y="206" font-family="sans-serif" font-size="12" fill="#516358">• Vận chuyển trực tiếp từ hợp tác xã</text>
        <text x="58" y="246" font-family="sans-serif" font-size="11" fill="#76877C">* Dữ liệu minh họa cho bản demo thương mại điện tử</text>
      </svg>
    `),
  coldPackDelivery: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600">
      <rect width="400" height="300" fill="#F2F6F3"/>
      <ellipse cx="200" cy="236" rx="112" ry="20" fill="#132219" fill-opacity="0.1"/>
      <g transform="translate(200 156)">
        <polygon points="-76,-22 0,-56 76,-22 0,12" fill="#DFBE92" stroke="#9B7748" stroke-width="2"/>
        <polygon points="-76,-22 0,12 0,72 -76,38" fill="#CDA775" stroke="#9B7748" stroke-width="2"/>
        <polygon points="76,-22 0,12 0,72 76,38" fill="#BD9664" stroke="#9B7748" stroke-width="2"/>
        <path d="M-38 -39 L38 -5" stroke="#1B6B3A" stroke-width="10" opacity="0.85"/>
        <circle cx="-38" cy="26" r="14" fill="#1B6B3A"/>
        <path d="M-44 26 L-39 31 L-31 21" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </g>
      <text x="200" y="268" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#3B4F43">Thùng giấy thoáng khí &amp; gói giữ mát hàng nông sản</text>
    </svg>
  `),
};

// Deterministic scannable-style SVG QR generator for Traceability & Demo Bank Transfer
export function generateDemoQrSvg(seedText: string, accent = '#132219'): string {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells: string[] = [];
  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const drawFinder = (ox: number, oy: number) => {
    cells.push(`<rect x="${ox}" y="${oy}" width="7" height="7" fill="${accent}" rx="0.6"/>`);
    cells.push(`<rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" fill="#FFFFFF" rx="0.3"/>`);
    cells.push(`<rect x="${ox + 2}" y="${oy + 2}" width="3" height="3" fill="${accent}" rx="0.2"/>`);
  };

  drawFinder(0, 0);
  drawFinder(size - 7, 0);
  drawFinder(0, size - 7);

  let state = Math.abs(hash) || 12345;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) continue;
      if ((r === 7 && c < 8) || (c === 7 && r < 8)) continue;
      if ((r === 7 && c >= size - 8) || (c === size - 8 && r < 8)) continue;
      if ((r === size - 8 && c < 8) || (c === 7 && r >= size - 8)) continue;

      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      if ((state & 1) === 1) {
        cells.push(`<rect x="${c}" y="${r}" width="0.95" height="0.95" fill="${accent}" rx="0.15"/>`);
      }
    }
  }

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${size + 4} ${size + 4}" width="220" height="220">
      <rect x="-2" y="-2" width="${size + 4}" height="${size + 4}" fill="#FFFFFF" rx="2"/>
      ${cells.join('')}
    </svg>
  `);
}
