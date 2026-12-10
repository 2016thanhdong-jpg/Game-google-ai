import { CountrySkin, HatId } from '../types/game';

/**
 * Full roster of:
 * 1) All current & former Communist / Socialist states
 * 2) Top 25 Richest Economies in the World (Nominal GDP)
 */
export const COUNTRY_SKINS: CountrySkin[] = [
  // Current Communist States
  { id: 'vietnam', name: 'Việt Nam', categories: ['current_communist', 'southeast_asia'], note: 'Nhân vật chính · Cờ đỏ sao vàng' },
  { id: 'china', name: 'Trung Quốc', categories: ['current_communist', 'top_25_gdp'], gdpRank: 2, note: 'Cộng sản hiện tại · Top 2 GDP' },
  { id: 'laos', name: 'Lào', categories: ['current_communist', 'southeast_asia'], note: 'Người anh em chí cốt · Đông Nam Á' },
  { id: 'cuba', name: 'Cuba', categories: ['current_communist'], note: 'Hòn đảo tự do Caribe' },
  { id: 'north_korea', name: 'Triều Tiên', categories: ['current_communist'], note: 'CHDCND Triều Tiên' },

  // Former Communist / Socialist States
  { id: 'ussr', name: 'Liên Xô (USSR)', categories: ['former_communist'], note: 'Liên bang Xô Viết (1922–1991)' },
  { id: 'east_germany', name: 'Đông Đức (CHDC Đức)', categories: ['former_communist'], note: 'DDR (1949–1990)' },
  { id: 'poland_prl', name: 'Ba Lan (CHND)', categories: ['former_communist'], note: 'Cộng hòa Nhân dân Ba Lan' },
  { id: 'czechoslovakia', name: 'Tiệp Khắc', categories: ['former_communist'], note: 'CHXHCN Tiệp Khắc' },
  { id: 'hungary_pr', name: 'Hungary (CHND)', categories: ['former_communist'], note: 'Cộng hòa Nhân dân Hungary' },
  { id: 'romania_sr', name: 'Romania (CHXHCN)', categories: ['former_communist'], note: 'Cộng hòa XHCN Romania' },
  { id: 'bulgaria_pr', name: 'Bulgaria (CHND)', categories: ['former_communist'], note: 'Cộng hòa Nhân dân Bulgaria' },
  { id: 'yugoslavia', name: 'Nam Tư (CHLB XHCN)', categories: ['former_communist'], note: 'SFR Yugoslavia' },
  { id: 'albania_psr', name: 'Albania (CHND XHCN)', categories: ['former_communist'], note: 'Albania thời XHCN' },
  { id: 'mongolia_pr', name: 'Mông Cổ (CHND)', categories: ['former_communist'], note: 'Cộng hòa Nhân dân Mông Cổ' },
  { id: 'cambodia_prk', name: 'Campuchia (CHND)', categories: ['former_communist', 'southeast_asia'], note: 'CHND Campuchia (1979–1989)' },
  { id: 'ethiopia_derg', name: 'Ethiopia (CHDCND)', categories: ['former_communist'], note: 'CHDCND Ethiopia' },
  { id: 'angola_pr', name: 'Angola (CHND)', categories: ['former_communist'], note: 'CHND Angola (1975–1992)' },
  { id: 'mozambique_pr', name: 'Mozambique (CHND)', categories: ['former_communist'], note: 'CHND Mozambique (1975–1990)' },
  { id: 'south_yemen', name: 'Nam Yemen', categories: ['former_communist'], note: 'CHDCND Yemen' },
  { id: 'afghanistan_dra', name: 'Afghanistan (CHDC)', categories: ['former_communist'], note: 'CHDC Afghanistan' },
  { id: 'benin_pr', name: 'Benin (CHND)', categories: ['former_communist'], note: 'CHND Benin' },
  { id: 'congo_pr', name: 'Congo (CHND)', categories: ['former_communist'], note: 'CHND Congo-Brazzaville' },
  { id: 'somalia_sdr', name: 'Somalia (CHDC)', categories: ['former_communist'], note: 'CHDC Somalia' },

  // Southeast Asia & Mongolia Expansion (Update Đông Nam Á)
  { id: 'thailand', name: 'Thái Lan', categories: ['southeast_asia'], note: 'Đông Nam Á · Xứ Chùa Vàng' },
  { id: 'cambodia', name: 'Campuchia', categories: ['southeast_asia'], note: 'Đông Nam Á · Vương quốc Angkor' },
  { id: 'singapore', name: 'Singapore', categories: ['southeast_asia'], note: 'Đông Nam Á · Đảo Quốc Sư Tử' },
  { id: 'malaysia', name: 'Malaysia', categories: ['southeast_asia'], note: 'Đông Nam Á · Tháp Đôi Petronas' },
  { id: 'philippines', name: 'Philippines', categories: ['southeast_asia'], note: 'Đông Nam Á · Quần đảo Manila' },
  { id: 'myanmar', name: 'Myanmar', categories: ['southeast_asia'], note: 'Đông Nam Á · Chùa Vàng Shwedagon' },
  { id: 'brunei', name: 'Brunei', categories: ['southeast_asia'], note: 'Đông Nam Á · Vương quốc Dầu Mỏ' },
  { id: 'timor_leste', name: 'Đông Timor', categories: ['southeast_asia'], note: 'Đông Nam Á · Timor-Leste' },
  { id: 'mongolia', name: 'Mông Cổ', categories: ['southeast_asia'], note: 'Thảo nguyên Mông Cổ · Cờ Soyombo' },

  // Top 25 Richest Economies in the World (China already listed above with gdpRank: 2)
  { id: 'usa', name: 'Mỹ (Hoa Kỳ)', categories: ['top_25_gdp'], gdpRank: 1, note: 'Top 1 GDP thế giới' },
  { id: 'germany', name: 'Đức', categories: ['top_25_gdp'], gdpRank: 3, note: 'Top 3 GDP thế giới' },
  { id: 'japan', name: 'Nhật Bản', categories: ['top_25_gdp'], gdpRank: 4, note: 'Top 4 GDP thế giới' },
  { id: 'india', name: 'Ấn Độ', categories: ['top_25_gdp'], gdpRank: 5, note: 'Top 5 GDP thế giới' },
  { id: 'uk', name: 'Anh (UK)', categories: ['top_25_gdp'], gdpRank: 6, note: 'Top 6 GDP thế giới' },
  { id: 'france', name: 'Pháp', categories: ['top_25_gdp'], gdpRank: 7, note: 'Top 7 GDP thế giới' },
  { id: 'italy', name: 'Ý (Italy)', categories: ['top_25_gdp'], gdpRank: 8, note: 'Top 8 GDP thế giới' },
  { id: 'brazil', name: 'Brazil', categories: ['top_25_gdp'], gdpRank: 9, note: 'Top 9 GDP thế giới' },
  { id: 'canada', name: 'Canada', categories: ['top_25_gdp'], gdpRank: 10, note: 'Top 10 GDP thế giới' },
  { id: 'russia', name: 'Nga', categories: ['top_25_gdp'], gdpRank: 11, note: 'Top 11 GDP thế giới' },
  { id: 'south_korea', name: 'Hàn Quốc', categories: ['top_25_gdp'], gdpRank: 12, note: 'Top 12 GDP thế giới' },
  { id: 'australia', name: 'Úc (Australia)', categories: ['top_25_gdp'], gdpRank: 13, note: 'Top 13 GDP thế giới' },
  { id: 'spain', name: 'Tây Ban Nha', categories: ['top_25_gdp'], gdpRank: 14, note: 'Top 14 GDP thế giới' },
  { id: 'mexico', name: 'Mexico', categories: ['top_25_gdp'], gdpRank: 15, note: 'Top 15 GDP thế giới' },
  { id: 'indonesia', name: 'Indonesia', categories: ['top_25_gdp', 'southeast_asia'], gdpRank: 16, note: 'Top 16 GDP · Đông Nam Á' },
  { id: 'turkey', name: 'Thổ Nhĩ Kỳ', categories: ['top_25_gdp'], gdpRank: 17, note: 'Top 17 GDP thế giới' },
  { id: 'netherlands', name: 'Hà Lan', categories: ['top_25_gdp'], gdpRank: 18, note: 'Top 18 GDP thế giới' },
  { id: 'saudi_arabia', name: 'Ả Rập Xê Út', categories: ['top_25_gdp'], gdpRank: 19, note: 'Top 19 GDP thế giới' },
  { id: 'switzerland', name: 'Thụy Sĩ', categories: ['top_25_gdp'], gdpRank: 20, note: 'Top 20 GDP thế giới' },
  { id: 'poland', name: 'Ba Lan', categories: ['top_25_gdp'], gdpRank: 21, note: 'Top 21 GDP thế giới' },
  { id: 'taiwan', name: 'Đài Loan', categories: ['top_25_gdp'], gdpRank: 22, note: 'Top 22 GDP thế giới' },
  { id: 'belgium', name: 'Bỉ', categories: ['top_25_gdp'], gdpRank: 23, note: 'Top 23 GDP thế giới' },
  { id: 'sweden', name: 'Thụy Điển', categories: ['top_25_gdp'], gdpRank: 24, note: 'Top 24 GDP thế giới' },
  { id: 'ireland', name: 'Ireland', categories: ['top_25_gdp'], gdpRank: 25, note: 'Top 25 GDP thế giới' },
  { id: 'iceland', name: 'Iceland (Đảo Bí Ẩn)', categories: [], note: 'Đảo Bí Ẩn Phía Bắc · Tiệm Hotdog' },
  { id: 'jamaica', name: 'Jamaica', categories: [], note: 'Update Islands · Đảo Hải Tặc Caribe' },
  { id: 'greece', name: 'Hy Lạp', categories: [], note: 'Update Islands · Đảo Núi Lửa Santorini' },
  { id: 'maldives', name: 'Maldives', categories: [], note: 'Update Islands · Đảo San Hô Nhiệt Đới' },
  { id: 'hawaii', name: 'Hawaii', categories: [], note: 'Update Islands · Đảo Cối Xay Gió' },
];

export function getCountryName(id: string): string {
  if (id === 'capitalist_corp') return 'Đặc vụ Tư Bản';
  if (id === 'fbi_agent') return 'FBI Mỹ';
  if (id === 'swat_unit') return 'Đặc nhiệm SWAT';
  if (id === 'polpot_troop') return 'Quân Pol Pot';
  if (id === 'pirate_clan') return 'Hải Tặc Đen';
  if (id === 'thailand') return 'Thái Lan';
  return COUNTRY_SKINS.find((c) => c.id === id)?.name ?? id;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  color: string,
  points = 5,
  rotation = -Math.PI / 2
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rotation + (i * Math.PI) / points;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawHammerSickle(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.4, size * 0.2);
  ctx.lineCap = 'round';
  // Sickle arc
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.65, -Math.PI * 0.75, Math.PI * 0.35);
  ctx.stroke();
  // Hammer handle & head
  ctx.beginPath();
  ctx.moveTo(-size * 0.5, size * 0.55);
  ctx.lineTo(size * 0.4, -size * 0.35);
  ctx.stroke();
  ctx.fillRect(size * 0.12, -size * 0.58, size * 0.42, size * 0.24);
  ctx.restore();
}

function drawHorizontalStripes(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, colors: string[]) {
  const h = s / colors.length;
  for (let i = 0; i < colors.length; i++) {
    ctx.fillStyle = colors[i];
    ctx.fillRect(x, y + i * h, s, h + 0.6);
  }
}

function drawVerticalStripes(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, colors: string[]) {
  const w = s / colors.length;
  for (let i = 0; i < colors.length; i++) {
    ctx.fillStyle = colors[i];
    ctx.fillRect(x + i * w, y, w + 0.6, s);
  }
}

/**
 * Draws the country flag inside a clipped square [cx-r, cy-r, 2r, 2r]
 */
export function drawFlagContent(ctx: CanvasRenderingContext2D, countryId: string, cx: number, cy: number, r: number) {
  const x = cx - r;
  const y = cy - r;
  const s = r * 2;

  switch (countryId) {
    case 'vietnam': {
      ctx.fillStyle = '#da251d';
      ctx.fillRect(x, y, s, s);
      drawStar(ctx, cx, cy, r * 0.56, r * 0.22, '#ffff00');
      break;
    }
    case 'china': {
      ctx.fillStyle = '#de2910';
      ctx.fillRect(x, y, s, s);
      drawStar(ctx, cx - r * 0.42, cy - r * 0.32, r * 0.32, r * 0.13, '#ffde00');
      drawStar(ctx, cx - r * 0.05, cy - r * 0.52, r * 0.11, r * 0.045, '#ffde00');
      drawStar(ctx, cx + r * 0.05, cy - r * 0.34, r * 0.11, r * 0.045, '#ffde00');
      drawStar(ctx, cx + r * 0.02, cy - r * 0.15, r * 0.11, r * 0.045, '#ffde00');
      drawStar(ctx, cx - r * 0.12, cy - r * 0.02, r * 0.11, r * 0.045, '#ffde00');
      break;
    }
    case 'laos': {
      ctx.fillStyle = '#ce1126';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#002868';
      ctx.fillRect(x, cy - r * 0.48, s, r * 0.96);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'cuba': {
      drawHorizontalStripes(ctx, x, y, s, ['#002a8f', '#ffffff', '#002a8f', '#ffffff', '#002a8f']);
      ctx.fillStyle = '#cf142b';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx + r * 0.05, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, cx - r * 0.45, cy, r * 0.24, r * 0.095, '#ffffff');
      break;
    }
    case 'north_korea': {
      ctx.fillStyle = '#024fa2';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, cy - r * 0.65, s, r * 1.3);
      ctx.fillStyle = '#ed1c27';
      ctx.fillRect(x, cy - r * 0.56, s, r * 1.12);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - r * 0.25, cy, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx - r * 0.25, cy, r * 0.3, r * 0.12, '#ed1c27');
      break;
    }
    case 'ussr': {
      ctx.fillStyle = '#cc0000';
      ctx.fillRect(x, y, s, s);
      drawHammerSickle(ctx, cx - r * 0.35, cy - r * 0.22, r * 0.36, '#ffd700');
      drawStar(ctx, cx - r * 0.35, cy - r * 0.58, r * 0.13, r * 0.06, '#ffd700');
      break;
    }
    case 'east_germany': {
      drawHorizontalStripes(ctx, x, y, s, ['#000000', '#dd0000', '#ffce00']);
      ctx.fillStyle = '#dd0000';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffce00';
      ctx.lineWidth = Math.max(1.5, r * 0.09);
      ctx.stroke();
      break;
    }
    case 'poland_prl':
    case 'poland': {
      drawHorizontalStripes(ctx, x, y, s, ['#ffffff', '#dc143c']);
      break;
    }
    case 'czechoslovakia': {
      drawHorizontalStripes(ctx, x, y, s, ['#ffffff', '#d7141a']);
      ctx.fillStyle = '#11457e';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'hungary_pr': {
      drawHorizontalStripes(ctx, x, y, s, ['#cd2a3e', '#ffffff', '#436f4d']);
      ctx.fillStyle = '#cd2a3e';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy - r * 0.03, r * 0.15, r * 0.06, '#ffd700');
      break;
    }
    case 'romania_sr': {
      drawVerticalStripes(ctx, x, y, s, ['#002b7f', '#fcd116', '#ce1126']);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy - r * 0.14, r * 0.1, r * 0.04, '#ce1126');
      break;
    }
    case 'bulgaria_pr': {
      drawHorizontalStripes(ctx, x, y, s, ['#ffffff', '#00966e', '#d62612']);
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(cx - r * 0.35, cy - r * 0.55, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'yugoslavia': {
      drawHorizontalStripes(ctx, x, y, s, ['#003893', '#ffffff', '#de0000']);
      drawStar(ctx, cx, cy, r * 0.38, r * 0.16, '#de0000');
      drawStar(ctx, cx, cy, r * 0.32, r * 0.13, '#ffd700');
      drawStar(ctx, cx, cy, r * 0.27, r * 0.11, '#de0000');
      break;
    }
    case 'albania_psr': {
      ctx.fillStyle = '#e41e20';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.08, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy - r * 0.45, r * 0.18, r * 0.08, '#ffd700');
      break;
    }
    case 'mongolia_pr': {
      drawVerticalStripes(ctx, x, y, s, ['#c4272f', '#015197', '#c4272f']);
      ctx.fillStyle = '#f9cf02';
      ctx.fillRect(cx - r * 0.65, cy - r * 0.3, r * 0.25, r * 0.65);
      drawStar(ctx, cx - r * 0.52, cy - r * 0.46, r * 0.14, r * 0.06, '#f9cf02');
      break;
    }
    case 'cambodia_prk': {
      ctx.fillStyle = '#da121a';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffd700';
      // 5 stylized Angkor towers
      for (let i = -2; i <= 2; i++) {
        const h = (3 - Math.abs(i)) * r * 0.18;
        ctx.fillRect(cx + i * r * 0.14 - r * 0.04, cy + r * 0.25 - h, r * 0.08, h);
      }
      ctx.fillRect(cx - r * 0.38, cy + r * 0.2, r * 0.76, r * 0.14);
      break;
    }
    case 'ethiopia_derg': {
      drawHorizontalStripes(ctx, x, y, s, ['#078930', '#fcdd09', '#da121a']);
      ctx.fillStyle = '#0f47af';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx, cy, r * 0.18, r * 0.07, '#fcdd09');
      break;
    }
    case 'angola_pr': {
      drawHorizontalStripes(ctx, x, y, s, ['#cc092f', '#000000']);
      ctx.strokeStyle = '#ffcb00';
      ctx.lineWidth = Math.max(2, r * 0.12);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.34, -Math.PI * 0.5, Math.PI * 0.65);
      ctx.stroke();
      drawStar(ctx, cx - r * 0.08, cy - r * 0.08, r * 0.16, r * 0.07, '#ffcb00');
      break;
    }
    case 'mozambique_pr': {
      drawHorizontalStripes(ctx, x, y, s, ['#007168', '#000000', '#fce100']);
      ctx.fillStyle = '#d21034';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, cx - r * 0.45, cy, r * 0.22, r * 0.09, '#fce100');
      break;
    }
    case 'south_yemen': {
      drawHorizontalStripes(ctx, x, y, s, ['#ce1126', '#ffffff', '#000000']);
      ctx.fillStyle = '#007a3d';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, cx - r * 0.45, cy, r * 0.22, r * 0.09, '#ce1126');
      break;
    }
    case 'afghanistan_dra': {
      drawHorizontalStripes(ctx, x, y, s, ['#000000', '#bf0000', '#009900']);
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(cx - r * 0.45, cy - r * 0.45, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'benin_pr': {
      ctx.fillStyle = '#008751';
      ctx.fillRect(x, y, s, s);
      drawStar(ctx, cx - r * 0.45, cy - r * 0.45, r * 0.26, r * 0.11, '#e8112d');
      break;
    }
    case 'congo_pr': {
      ctx.fillStyle = '#dc241f';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#009543';
      ctx.beginPath();
      ctx.arc(cx - r * 0.38, cy - r * 0.35, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx - r * 0.38, cy - r * 0.4, r * 0.14, r * 0.06, '#ffd700');
      break;
    }
    case 'somalia_sdr': {
      ctx.fillStyle = '#4189dd';
      ctx.fillRect(x, y, s, s);
      drawStar(ctx, cx, cy, r * 0.48, r * 0.19, '#ffffff');
      break;
    }
    case 'usa':
    case 'fbi_agent': {
      const stripes = 9;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#b22234' : '#ffffff';
        ctx.fillRect(x, y + (i * s) / stripes, s, s / stripes + 0.5);
      }
      ctx.fillStyle = '#3c3b6e';
      ctx.fillRect(x, y, s * 0.5, s * 0.55);
      ctx.fillStyle = '#ffffff';
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          ctx.beginPath();
          ctx.arc(x + r * 0.22 + col * r * 0.28, y + r * 0.22 + row * r * 0.28, r * 0.06, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'capitalist_corp': {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#10b981';
      ctx.font = `bold ${Math.round(r * 1.1)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', cx, cy + 2);
      break;
    }
    case 'swat_unit': {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x, cy - r * 0.18, s, r * 0.36);
      break;
    }
    case 'polpot_troop': {
      // Dark Khmer Rouge flag with red-on-black Angkor Wat outline
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(x, y + s * 0.56, s, s * 0.44);
      ctx.fillStyle = '#fbbf24';
      for (let i = -1; i <= 1; i++) {
        const h = (2 - Math.abs(i)) * r * 0.22;
        ctx.fillRect(cx + i * r * 0.18 - r * 0.05, cy + r * 0.1 - h, r * 0.1, h);
      }
      break;
    }
    case 'thailand': {
      drawHorizontalStripes(ctx, x, y, s, ['#a51931', '#f4f5f8', '#2d2a4a', '#2d2a4a', '#f4f5f8', '#a51931']);
      break;
    }
    case 'cambodia': {
      ctx.fillStyle = '#032ea1';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#e00025';
      ctx.fillRect(x, y + s * 0.25, s, s * 0.5);
      // White Angkor Wat silhouette
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - r * 0.42, cy + r * 0.14, r * 0.84, r * 0.16);
      for (let i = -2; i <= 2; i++) {
        const th = (3 - Math.abs(i)) * r * 0.14;
        ctx.fillRect(cx + i * r * 0.14 - r * 0.04, cy + r * 0.14 - th, r * 0.08, th);
      }
      break;
    }
    case 'singapore': {
      drawHorizontalStripes(ctx, x, y, s, ['#ef3340', '#ffffff']);
      // White crescent moon & 5 stars on upper-left red half
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - r * 0.42, cy - r * 0.44, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef3340';
      ctx.beginPath();
      ctx.arc(cx - r * 0.3, cy - r * 0.44, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        drawStar(
          ctx,
          cx - r * 0.18 + Math.cos(a) * r * 0.2,
          cy - r * 0.44 + Math.sin(a) * r * 0.2,
          r * 0.07,
          r * 0.03,
          '#ffffff'
        );
      }
      break;
    }
    case 'malaysia': {
      const mStripes = 10;
      for (let i = 0; i < mStripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#cc0001' : '#ffffff';
        ctx.fillRect(x, y + (i * s) / mStripes, s, s / mStripes + 0.5);
      }
      ctx.fillStyle = '#010066';
      ctx.fillRect(x, y, s * 0.54, s * 0.54);
      ctx.fillStyle = '#ffcc00';
      ctx.beginPath();
      ctx.arc(x + r * 0.42, y + r * 0.5, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#010066';
      ctx.beginPath();
      ctx.arc(x + r * 0.52, y + r * 0.5, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, x + r * 0.72, y + r * 0.5, r * 0.18, r * 0.07, '#ffcc00', 8);
      break;
    }
    case 'philippines': {
      drawHorizontalStripes(ctx, x, y, s, ['#0038a8', '#ce1126']);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx + r * 0.08, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, cx - r * 0.48, cy, r * 0.24, r * 0.12, '#fcd116', 8);
      drawStar(ctx, cx - r * 0.74, cy - r * 0.54, r * 0.09, r * 0.04, '#fcd116');
      drawStar(ctx, cx - r * 0.74, cy + r * 0.54, r * 0.09, r * 0.04, '#fcd116');
      drawStar(ctx, cx - r * 0.14, cy, r * 0.09, r * 0.04, '#fcd116');
      break;
    }
    case 'myanmar': {
      drawHorizontalStripes(ctx, x, y, s, ['#fecb00', '#34b233', '#ea2839']);
      drawStar(ctx, cx, cy, r * 0.46, r * 0.18, '#ffffff');
      break;
    }
    case 'brunei': {
      ctx.fillStyle = '#f7e017';
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = r * 0.34;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.2, y + r * 0.25);
      ctx.lineTo(x + s + r * 0.2, y + s - r * 0.6);
      ctx.stroke();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = r * 0.26;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.2, y + r * 0.58);
      ctx.lineTo(x + s + r * 0.2, y + s - r * 0.24);
      ctx.stroke();
      ctx.fillStyle = '#cf1126';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'timor_leste': {
      ctx.fillStyle = '#dc241f';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffc726';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx + r * 0.2, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx - r * 0.15, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawStar(ctx, cx - r * 0.58, cy, r * 0.22, r * 0.09, '#ffffff', 5, -Math.PI / 3);
      break;
    }
    case 'mongolia': {
      drawVerticalStripes(ctx, x, y, s, ['#da2032', '#0066b3', '#da2032']);
      ctx.fillStyle = '#ffd900';
      ctx.fillRect(cx - r * 0.68, cy - r * 0.32, r * 0.26, r * 0.64);
      ctx.beginPath();
      ctx.arc(cx - r * 0.55, cy - r * 0.48, r * 0.13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'germany': {
      drawHorizontalStripes(ctx, x, y, s, ['#000000', '#dd0000', '#ffce00']);
      break;
    }
    case 'japan': {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#bc002d';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'india': {
      drawHorizontalStripes(ctx, x, y, s, ['#ff9933', '#ffffff', '#138808']);
      ctx.strokeStyle = '#000080';
      ctx.lineWidth = Math.max(1.5, r * 0.08);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'uk': {
      ctx.fillStyle = '#012169';
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = r * 0.28;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s, y + s);
      ctx.moveTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.stroke();
      ctx.strokeStyle = '#c8102e';
      ctx.lineWidth = r * 0.13;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s, y + s);
      ctx.moveTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - r * 0.22, y, r * 0.44, s);
      ctx.fillRect(x, cy - r * 0.22, s, r * 0.44);
      ctx.fillStyle = '#c8102e';
      ctx.fillRect(cx - r * 0.13, y, r * 0.26, s);
      ctx.fillRect(x, cy - r * 0.13, s, r * 0.26);
      break;
    }
    case 'france': {
      drawVerticalStripes(ctx, x, y, s, ['#0055a4', '#ffffff', '#ef4135']);
      break;
    }
    case 'italy': {
      drawVerticalStripes(ctx, x, y, s, ['#009246', '#ffffff', '#ce2b37']);
      break;
    }
    case 'brazil': {
      ctx.fillStyle = '#009c3b';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffdf00';
      ctx.beginPath();
      ctx.moveTo(cx, y + r * 0.22);
      ctx.lineTo(x + s - r * 0.22, cy);
      ctx.lineTo(cx, y + s - r * 0.22);
      ctx.lineTo(x + r * 0.22, cy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#002776';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'canada': {
      drawVerticalStripes(ctx, x, y, s, ['#ff0000', '#ffffff', '#ffffff', '#ff0000']);
      // Maple leaf stylized
      ctx.fillStyle = '#ff0000';
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.38);
      ctx.lineTo(cx + r * 0.14, cy - r * 0.12);
      ctx.lineTo(cx + r * 0.34, cy - r * 0.14);
      ctx.lineTo(cx + r * 0.22, cy + r * 0.1);
      ctx.lineTo(cx + r * 0.06, cy + r * 0.18);
      ctx.lineTo(cx + r * 0.06, cy + r * 0.36);
      ctx.lineTo(cx - r * 0.06, cy + r * 0.36);
      ctx.lineTo(cx - r * 0.06, cy + r * 0.18);
      ctx.lineTo(cx - r * 0.22, cy + r * 0.1);
      ctx.lineTo(cx - r * 0.34, cy - r * 0.14);
      ctx.lineTo(cx - r * 0.14, cy - r * 0.12);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'russia': {
      drawHorizontalStripes(ctx, x, y, s, ['#ffffff', '#0039a6', '#d52b1e']);
      break;
    }
    case 'south_korea': {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#cd2e3a';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.36, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#0047a0';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.36, 0, Math.PI);
      ctx.fill();
      break;
    }
    case 'australia': {
      ctx.fillStyle = '#00008b';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#c8102e';
      ctx.fillRect(x, y + r * 0.25, r * 0.85, r * 0.18);
      ctx.fillRect(x + r * 0.33, y, r * 0.18, r * 0.72);
      drawStar(ctx, cx + r * 0.38, cy - r * 0.2, r * 0.16, r * 0.07, '#ffffff', 7);
      drawStar(ctx, cx - r * 0.35, cy + r * 0.35, r * 0.22, r * 0.09, '#ffffff', 7);
      break;
    }
    case 'spain': {
      ctx.fillStyle = '#aa151b';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#f1bf00';
      ctx.fillRect(x, cy - r * 0.45, s, r * 0.9);
      ctx.fillStyle = '#aa151b';
      ctx.fillRect(cx - r * 0.38, cy - r * 0.18, r * 0.22, r * 0.34);
      break;
    }
    case 'mexico': {
      drawVerticalStripes(ctx, x, y, s, ['#006847', '#ffffff', '#ce1126']);
      ctx.fillStyle = '#8b5a2b';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'indonesia': {
      drawHorizontalStripes(ctx, x, y, s, ['#ce1126', '#ffffff']);
      break;
    }
    case 'turkey': {
      ctx.fillStyle = '#e30a17';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - r * 0.15, cy, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e30a17';
      ctx.beginPath();
      ctx.arc(cx - r * 0.04, cy, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      drawStar(ctx, cx + r * 0.25, cy, r * 0.18, r * 0.07, '#ffffff');
      break;
    }
    case 'netherlands': {
      drawHorizontalStripes(ctx, x, y, s, ['#ae1c28', '#ffffff', '#21468b']);
      break;
    }
    case 'saudi_arabia': {
      ctx.fillStyle = '#006c35';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - r * 0.45, cy + r * 0.25, r * 0.9, r * 0.09);
      ctx.fillRect(cx - r * 0.38, cy - r * 0.18, r * 0.76, r * 0.18);
      break;
    }
    case 'switzerland': {
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - r * 0.15, cy - r * 0.48, r * 0.3, r * 0.96);
      ctx.fillRect(cx - r * 0.48, cy - r * 0.15, r * 0.96, r * 0.3);
      break;
    }
    case 'taiwan': {
      ctx.fillStyle = '#fe0000';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#000095';
      ctx.fillRect(x, y, s * 0.52, s * 0.52);
      drawStar(ctx, x + s * 0.26, y + s * 0.26, r * 0.26, r * 0.13, '#ffffff', 12);
      break;
    }
    case 'belgium': {
      drawVerticalStripes(ctx, x, y, s, ['#000000', '#fae042', '#ed2939']);
      break;
    }
    case 'sweden': {
      ctx.fillStyle = '#006aa7';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#fecc00';
      ctx.fillRect(cx - r * 0.35, y, r * 0.26, s);
      ctx.fillRect(x, cy - r * 0.13, s, r * 0.26);
      break;
    }
    case 'ireland': {
      drawVerticalStripes(ctx, x, y, s, ['#169b62', '#ffffff', '#ff883e']);
      break;
    }
    case 'iceland': {
      ctx.fillStyle = '#02529c';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - r * 0.38, y, r * 0.34, s);
      ctx.fillRect(x, cy - r * 0.17, s, r * 0.34);
      ctx.fillStyle = '#dc1e35';
      ctx.fillRect(cx - r * 0.3, y, r * 0.18, s);
      ctx.fillRect(x, cy - r * 0.09, s, r * 0.18);
      break;
    }
    case 'jamaica': {
      // Green top/bottom triangles & black left/right triangles + gold saltire X
      ctx.fillStyle = '#009b3a';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.moveTo(x + s, y);
      ctx.lineTo(cx, cy);
      ctx.lineTo(x + s, y + s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fed100';
      ctx.lineWidth = r * 0.28;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s, y + s);
      ctx.moveTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.stroke();
      break;
    }
    case 'greece': {
      const gStripes = 9;
      for (let i = 0; i < gStripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#0d5eaf' : '#ffffff';
        ctx.fillRect(x, y + (i * s) / gStripes, s, s / gStripes + 0.5);
      }
      ctx.fillStyle = '#0d5eaf';
      ctx.fillRect(x, y, s * 0.52, s * 0.52);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + s * 0.21, y, s * 0.1, s * 0.52);
      ctx.fillRect(x, y + s * 0.21, s * 0.52, s * 0.1);
      break;
    }
    case 'maldives': {
      ctx.fillStyle = '#d21034';
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#007e3a';
      ctx.fillRect(x + r * 0.28, y + r * 0.28, s - r * 0.56, s - r * 0.56);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx + r * 0.06, cy, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#007e3a';
      ctx.beginPath();
      ctx.arc(cx + r * 0.16, cy, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'hawaii': {
      const hStripes = 8;
      const hCols = ['#ffffff', '#c8102e', '#012169'];
      for (let i = 0; i < hStripes; i++) {
        ctx.fillStyle = hCols[i % 3];
        ctx.fillRect(x, y + (i * s) / hStripes, s, s / hStripes + 0.5);
      }
      ctx.fillStyle = '#012169';
      ctx.fillRect(x, y, s * 0.5, s * 0.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + s * 0.2, y, s * 0.1, s * 0.5);
      ctx.fillRect(x, y + s * 0.2, s * 0.5, s * 0.1);
      ctx.fillStyle = '#c8102e';
      ctx.fillRect(x + s * 0.22, y, s * 0.06, s * 0.5);
      ctx.fillRect(x, y + s * 0.22, s * 0.5, s * 0.06);
      break;
    }
    case 'pirate_clan': {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x, y, s, s);
      // Crossed cutlass bars + white skull silhouette
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = Math.max(2, r * 0.12);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.42, cy + r * 0.46);
      ctx.lineTo(cx + r * 0.42, cy - r * 0.05);
      ctx.moveTo(cx + r * 0.42, cy + r * 0.46);
      ctx.lineTo(cx - r * 0.42, cy - r * 0.05);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.05, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - r * 0.15, cy + r * 0.14, r * 0.3, r * 0.16);
      break;
    }
    default: {
      ctx.fillStyle = '#475569';
      ctx.fillRect(x, y, s, s);
      break;
    }
  }
}

export function drawHat(ctx: CanvasRenderingContext2D, hat: HatId, cx: number, cy: number, r: number) {
  if (hat === 'none') return;
  ctx.save();
  if (hat === 'pilot_helmet') {
    // Classic MiG Fighter Pilot Helmet with visor & oxygen mask hint
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.22, r * 0.92, Math.PI * 1.05, Math.PI * 1.95);
    ctx.lineTo(cx + r * 0.85, cy - r * 0.05);
    ctx.lineTo(cx - r * 0.85, cy - r * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Amber/gold reflective flight visor
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.32, r * 0.58, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Red star insignia
    drawStar(ctx, cx, cy - r * 0.72, r * 0.18, r * 0.08, '#ef4444');
  } else if (hat === 'santa_hat') {
    // Santa red cone + white brim & pompom
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.82, cy - r * 0.55);
    ctx.quadraticCurveTo(cx - r * 0.2, cy - r * 1.55, cx + r * 0.75, cy - r * 1.05);
    ctx.lineTo(cx + r * 0.82, cy - r * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // White fluff brim
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.88, cy - r * 0.72, r * 1.76, r * 0.3, 6);
    ctx.fill();
    ctx.stroke();

    // Pompom
    ctx.beginPath();
    ctx.arc(cx + r * 0.78, cy - r * 1.05, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'non_coi') {
    // Vietnamese Pith Helmet (Nón Cối)
    ctx.fillStyle = '#4d5e3c';
    ctx.strokeStyle = '#1a2414';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.58, r * 1.08, r * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.62, r * 0.62, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    drawStar(ctx, cx, cy - r * 0.88, r * 0.16, r * 0.07, '#facc15');
  } else if (hat === 'ushanka') {
    // Soviet Ushanka fur hat
    ctx.fillStyle = '#57534e';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.85, cy - r * 1.1, r * 1.7, r * 0.58, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(cx - r * 0.92, cy - r * 0.68, r * 0.28, r * 0.5);
    ctx.strokeRect(cx - r * 0.92, cy - r * 0.68, r * 0.28, r * 0.5);
    ctx.fillRect(cx + r * 0.64, cy - r * 0.68, r * 0.28, r * 0.5);
    ctx.strokeRect(cx + r * 0.64, cy - r * 0.68, r * 0.28, r * 0.5);
    drawStar(ctx, cx, cy - r * 0.82, r * 0.16, r * 0.07, '#ef4444');
  } else if (hat === 'top_hat') {
    // Classic British Gentleman Top Hat
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    // Brim
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.58, r * 1.04, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Tall crown
    ctx.fillRect(cx - r * 0.6, cy - r * 1.38, r * 1.2, r * 0.8);
    ctx.strokeRect(cx - r * 0.6, cy - r * 1.38, r * 1.2, r * 0.8);
    // Red/gold London ribbon band
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(cx - r * 0.6, cy - r * 0.78, r * 1.2, r * 0.16);
  } else if (hat === 'non_la') {
    // Iconic Vietnamese Conical Leaf Hat (Nón Lá)
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.52, cy - r * 0.25);
    ctx.quadraticCurveTo(cx, cy + r * 0.38, cx + r * 0.52, cy - r * 0.25);
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.38);
    ctx.lineTo(cx - r * 1.22, cy - r * 0.42);
    ctx.quadraticCurveTo(cx, cy - r * 0.24, cx + r * 1.22, cy - r * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'mongol_malgai') {
    // Iconic Mongolian Steppe Warrior / Khagan Hat
    ctx.fillStyle = '#1e3a8a';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.48);
    ctx.lineTo(cx - r * 0.85, cy - r * 0.55);
    ctx.lineTo(cx + r * 0.85, cy - r * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Fur rim & golden finial
    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = '#1c1917';
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.96, cy - r * 0.72, r * 1.92, r * 0.34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 1.48, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'songkok') {
    // Classic Southeast Asian Songkok / Peci Cap
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.78, cy - r * 1.08, r * 1.56, r * 0.54, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx - r * 0.76, cy - r * 0.68, r * 1.52, r * 0.12);
  } else if (hat === 'chada') {
    // Ornate Thai Golden Crown (Chada)
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.65);
    ctx.lineTo(cx - r * 0.24, cy - r * 1.05);
    ctx.lineTo(cx - r * 0.74, cy - r * 0.56);
    ctx.lineTo(cx + r * 0.74, cy - r * 0.56);
    ctx.lineTo(cx + r * 0.24, cy - r * 1.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.76, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'salakot') {
    // Traditional Woven Salakot Hat
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.54, r * 1.15, r * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.58, r * 0.58, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 1.2, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'chef_hat') {
    // Tall puffy Baker / Hotdog Chef Toque Hat
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    // Puffy top cloud
    ctx.beginPath();
    ctx.arc(cx - r * 0.34, cy - r * 1.22, r * 0.36, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.34, cy - r * 1.22, r * 0.36, 0, Math.PI * 2);
    ctx.arc(cx, cy - r * 1.36, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Pleated headband
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.72, cy - r * 1.05, r * 1.44, r * 0.52, 5);
    ctx.fill();
    ctx.stroke();
    // Amber hotdog band accent
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(cx - r * 0.7, cy - r * 0.68, r * 1.4, r * 0.13);
  } else if (hat === 'pirate_hat') {
    // Classic Pirate Tricorn Captain Hat with gold trim & skull badge
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - r * 1.18, cy - r * 0.45);
    ctx.quadraticCurveTo(cx - r * 0.55, cy - r * 1.38, cx, cy - r * 1.32);
    ctx.quadraticCurveTo(cx + r * 0.55, cy - r * 1.38, cx + r * 1.18, cy - r * 0.45);
    ctx.quadraticCurveTo(cx, cy - r * 0.32, cx - r * 1.18, cy - r * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Skull dot badge
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.85, r * 0.19, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'explorer_hat') {
    // Volcano Island Explorer Safari Helmet with Goggles
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * 0.55, r * 1.14, r * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.6, r * 0.66, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    // Goggles resting on crown
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(cx - r * 0.24, cy - r * 0.82, r * 0.16, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.24, cy - r * 0.82, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'sailor_cap') {
    // White & Navy Marine Sailor Cap
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - r * 0.84, cy - r * 0.96, r * 1.68, r * 0.46, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(cx - r * 0.84, cy - r * 0.68, r * 1.68, r * 0.18);
  } else if (hat === 'tropical_lei') {
    // Tropical Island Coral Flower Crown
    const petalCols = ['#fb7185', '#facc15', '#2dd4bf', '#f472b6', '#fb923c'];
    for (let i = 0; i < 5; i++) {
      const fx = cx - r * 0.72 + i * r * 0.36;
      const fy = cy - r * 0.66 - Math.sin((i / 4) * Math.PI) * r * 0.14;
      ctx.fillStyle = petalCols[i];
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawCountryball(
  ctx: CanvasRenderingContext2D,
  options: {
    countryId: string;
    x: number;
    y: number;
    radius: number;
    lookAngle?: number;
    hat?: HatId;
    angry?: boolean;
    hurt?: boolean;
    sunglasses?: boolean;
    beard?: boolean;
    squash?: number;
  }
) {
  const {
    countryId,
    x,
    y,
    radius,
    lookAngle = 0,
    hat = 'none',
    angry = false,
    hurt = false,
    sunglasses = false,
    beard = false,
    squash = 1,
  } = options;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 / squash, squash);

  // Drop shadow on ground
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.beginPath();
  ctx.ellipse(0, radius * 0.88, radius * 0.92, radius * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clip sphere for flag
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();

  drawFlagContent(ctx, countryId, 0, 0, radius);

  // Subtle 2.5D spherical shading
  const grad = ctx.createRadialGradient(-radius * 0.35, -radius * 0.35, radius * 0.1, 0, 0, radius);
  grad.addColorStop(0, 'rgba(255,255,255,0.28)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grad;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

  if (hurt) {
    ctx.fillStyle = 'rgba(239, 68, 68, 0.45)';
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  }
  ctx.restore();

  // Crisp countryball outline
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = Math.max(2, radius * 0.1);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Eyes facing lookAngle
  const eyeOffsetX = Math.cos(lookAngle) * radius * 0.25;
  const eyeOffsetY = Math.sin(lookAngle) * radius * 0.15 - radius * 0.08;
  const eyeSpan = radius * 0.34;
  const eyeR = radius * 0.22;

  if (sunglasses) {
    ctx.fillStyle = '#020617';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(eyeOffsetX - eyeSpan - eyeR, eyeOffsetY - eyeR * 0.75, eyeR * 2.1, eyeR * 1.45, 3);
    ctx.roundRect(eyeOffsetX + eyeSpan - eyeR * 1.1, eyeOffsetY - eyeR * 0.75, eyeR * 2.1, eyeR * 1.45, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(eyeOffsetX - eyeSpan + eyeR, eyeOffsetY - eyeR * 0.2);
    ctx.lineTo(eyeOffsetX + eyeSpan - eyeR, eyeOffsetY - eyeR * 0.2);
    ctx.stroke();
  } else {
    for (const side of [-1, 1]) {
      const ex = eyeOffsetX + side * eyeSpan;
      const ey = eyeOffsetY;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = Math.max(1.4, radius * 0.07);
      ctx.beginPath();
      if (angry) {
        // Angry slanted eyes
        ctx.ellipse(ex, ey, eyeR, eyeR * 0.85, side * 0.3, 0, Math.PI * 2);
      } else {
        ctx.arc(ex, ey, eyeR, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();

      // Pupil
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(ex + Math.cos(lookAngle) * eyeR * 0.22, ey + Math.sin(lookAngle) * eyeR * 0.15, eyeR * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Santa white beard
  if (beard) {
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-radius * 0.58, radius * 0.12);
    ctx.quadraticCurveTo(0, radius * 1.05, radius * 0.58, radius * 0.12);
    ctx.quadraticCurveTo(0, radius * 0.35, -radius * 0.58, radius * 0.12);
    ctx.fill();
    ctx.stroke();
  }

  // Hat
  drawHat(ctx, hat, 0, 0, radius);

  ctx.restore();
}
