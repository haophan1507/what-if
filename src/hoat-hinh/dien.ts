// Phần tính của bộ chạy nhịp: xếp nhịp theo câu kể, trạng thái mang từ nhịp này sang nhịp sau, dáng tay, tâm máy quay.
// File này không có JSX để `node --test` nhập thẳng được. Kiểu của dàn cảnh và nhịp nằm ở nhip.tsx.
import {tinhKhuyu, type Diem} from '../hinh/nguoi/khuyu.ts';
import type {DangTay, Tay} from '../hinh/nguoi/kieu.ts';
import {MAU} from '../hinh/mau.ts';
import {DU, YOUTUBE} from '../types.ts';
import {timCau, type Ctx} from './cau.ts';
import {GIUA_X, GIUA_Y, lopTai, mayTai, type May, type MocMay} from './may.ts';
import {ease, theoMoc, type Moc} from './moc.ts';
import type {ChiTiet, DanCanh, Nhip} from './nhip.tsx';

// ---------------------------------------------------------------- thời điểm
// số: giây từ đầu nhịp · chuỗi: lúc câu bắt đầu · [neo, giây]: lệch so với đầu câu · {e, lech}: lúc câu kết thúc
export type Tg = number | string | [string, number] | {e: string; lech?: number};
export type Khoang = boolean | [Tg, Tg][];

// Một nhịp đã xếp: dan là trạng thái đầu nhịp (đã tính `doi`), i0 là câu mở nhịp, tu là khung bắt đầu tính từ đầu cảnh.
export type NhipDaXep = {nhip: Nhip; dan: DanCanh; i0: number; tu: number; dur: number};

const loiNhip = (id: number, n: Nhip, loi: string): never => {
  throw new Error(`Cảnh ${id}, nhịp "${n.ten}" (neo "${n.neo}"): ${loi}`);
};

const timTrongNhip = (c: Ctx, n: Nhip, neo: string, tu: number): number => {
  let i: number;
  try {
    i = timCau(c.cau, neo, tu);
  } catch (loi) {
    return loiNhip(c.id, n, (loi as Error).message);
  }
  if (Math.round(c.cau[i].start * c.fps) >= c.tu + c.dur) {
    loiNhip(c.id, n, `"${neo}" khớp câu "${c.cau[i].text}", bắt đầu khi đã hết cảnh. Muốn tới hết câu trước thì dùng {e: '…'}`);
  }
  return i;
};

// Khung hình tính từ đầu nhịp
export const khungTai = (c: Ctx, d: NhipDaXep, tg: Tg): number => {
  if (typeof tg === 'number') return Math.round(tg * c.fps);
  const [neo, lech, ket] = typeof tg === 'string' ? [tg, 0, false] as const
    : Array.isArray(tg) ? [tg[0], tg[1], false] as const : [tg.e, tg.lech ?? 0, true] as const;
  const cau = c.cau[timTrongNhip(c, d.nhip, neo, d.i0)];
  return Math.round((cau[ket ? 'end' : 'start'] + lech) * c.fps) - c.tu - d.tu;
};

export const trongKhoang = (c: Ctx, d: NhipDaXep, k: Khoang | undefined, f: number): boolean =>
  Array.isArray(k) ? k.some(([a, b]) => f >= khungTai(c, d, a) && f < khungTai(c, d, b)) : !!k;

// noi: true là nói theo giọng kể: miệng nghỉ ở quãng lặng giữa các câu.
export const dangNoi = (c: Ctx, d: NhipDaXep, k: Khoang | undefined, f: number): boolean => {
  if (k !== true) return trongKhoang(c, d, k, f);
  const giay = (c.tu + d.tu + f) / c.fps;
  return c.cau.some((x) => giay >= x.start && giay < x.end);
};

// Độ mở miệng (0..1) ở giây `giay` của bản tiếng khi người nói theo giọng kể: mỗi tiếng của câu đang đọc là một lần mở,
// tiếng có a, o, e mở rộng hơn tiếng chỉ có i, u; sau dấu phẩy, chấm phẩy, hai chấm thì ngậm lại một quãng. Ngoài câu thì 0.
const MO_RONG = /[aăâeêoôơàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệòóỏõọồốổỗộờớởỡợ]/i;
export const moTheoCau = (cau: Ctx['cau'], giay: number): number => {
  const c = cau.find((x) => giay >= x.start && giay < x.end);
  if (!c) return 0;
  const o: {dai: number; mo: number}[] = [];
  for (const tieng of c.text.split(/\s+/)) {
    if (!/\p{L}|\p{N}/u.test(tieng)) continue;
    o.push({dai: 1, mo: MO_RONG.test(tieng) ? 1 : 0.55});
    if (/[,;:]$/.test(tieng)) o.push({dai: 0.7, mo: 0});
  }
  const tong = o.reduce((a, x) => a + x.dai, 0);
  let p = ((giay - c.start) / (c.end - c.start)) * tong;
  for (const x of o) {
    if (p < x.dai) return x.mo * Math.sin(Math.PI * (p / x.dai)) ** 0.8;
    p -= x.dai;
  }
  return 0;
};

// ---------------------------------------------------------------- trạng thái qua các nhịp
const soatTen = (c: Ctx, n: Nhip, dan: DanCanh) => {
  for (const [muc, ds] of [['doi', n.doi], ['nguoi', n.nguoi]] as const) {
    for (const ten of Object.keys(ds ?? {})) {
      if (!(ten in dan.nguoi)) loiNhip(c.id, n, `${muc} nói tới "${ten}" nhưng dàn cảnh chỉ có ${Object.keys(dan.nguoi).join(', ')}`);
    }
  }
};

const apDoi = (dan: DanCanh, n: Nhip): DanCanh => {
  const nguoi = {...dan.nguoi};
  for (const [ten, d] of Object.entries(n.doi ?? {})) {
    // `tay` mới thay cả hai tay, nên bỏ tayT, tayP cũ.
    nguoi[ten] = {...nguoi[ten], ...(d.tay ? {tayT: undefined, tayP: undefined} : {}), ...d};
  }
  return {...dan, nguoi};
};

// Vị trí ngang ở khung f. Mốc đầu muộn hơn đầu nhịp thì đi từ chỗ đang đứng tới đó.
export const xTai = (c: Ctx, d: NhipDaXep, ten: string, f: number): number => {
  const x0 = d.dan.nguoi[ten].x;
  const di = d.nhip.nguoi?.[ten]?.x;
  if (!di?.length) return x0;
  const moc = di.map(([t, x]): [number, number] => [khungTai(c, d, t), x]).sort((a, b) => a[0] - b[0]);
  return theoMoc(f, moc[0][0] > 0 ? [[0, x0], ...moc] : moc);
};

// Hết nhịp: chỗ đứng, đồ cầm, hướng nhìn giữ lại cho nhịp sau; tay và nét mặt trở về mặc định của dàn cảnh.
const ketNhip = (c: Ctx, d: NhipDaXep): DanCanh => {
  const nguoi = {...d.dan.nguoi};
  for (const [ten, ct] of Object.entries(d.nhip.nguoi ?? {})) {
    nguoi[ten] = {...nguoi[ten], x: xTai(c, d, ten, d.dur)};
    if (ct.doCam !== undefined) nguoi[ten].doCam = ct.doCam;
    if (ct.tayCam !== undefined) nguoi[ten].tayCam = ct.tayCam;
    if (ct.nhin !== undefined) nguoi[ten].nhin = ct.nhin;
  }
  return {...d.dan, nguoi};
};

// Soát người được cận mặt, chỗ đặt chữ, và tính thử mọi Tg khai trong nhịp, để lỗi lộ ra ngay từ khung đầu của cảnh.
// Tg nằm trong hàm vẽ (Hinh, C) thì không thấy được ở đây, chỉ báo lỗi khi vẽ tới.
const soatNhip = (c: Ctx, d: NhipDaXep) => {
  const {may} = d.nhip;
  // Mọi nhịp hiện đều có may; phép kiểm `may &&` chỉ để phòng nhịp dựng tay thiếu mục này.
  if (may && !Array.isArray(may) && 'mat' in may) {
    if (!(may.mat in d.dan.nguoi)) {
      loiNhip(c.id, d.nhip, `cận mặt "${may.mat}" nhưng dàn cảnh chỉ có ${Object.keys(d.dan.nguoi).join(', ')}`);
    }
    if (dangAn(d, may.mat)) loiNhip(c.id, d.nhip, `cận mặt "${may.mat}" nhưng người này đang ẩn`);
  }
  const tgs: Tg[] = [];
  for (const [ten, st] of Object.entries(d.dan.nguoi)) {
    const ct: ChiTiet = d.nhip.nguoi?.[ten] ?? {};
    for (const k of [ct.noi ?? st.noi, ct.cuoi ?? st.cuoi]) if (Array.isArray(k)) tgs.push(...k.flat());
    for (const o of ['tayT', 'tayP'] as const) {
      const tay = ct[o] ?? ct.tay ?? st[o];
      if (Array.isArray(tay)) tgs.push(...tay.map((m) => m[0]));
    }
    tgs.push(...(ct.x ?? []).map((m) => m[0]));
  }
  for (const t of d.nhip.them ?? []) {
    if ('tu' in t && t.tu !== undefined) tgs.push(t.tu);
    if ('den' in t && t.den !== undefined) tgs.push(t.den);
    if (t.loai === 'chu') {
      try {
        rongChu(t.x, t.rong);
      } catch (loi) {
        loiNhip(c.id, d.nhip, `"${t.chu}": ${(loi as Error).message}`);
      }
    }
    if (t.loai === 'thuoc') tgs.push(...t.phanTram.map((m) => m[0]));
  }
  for (const tg of tgs) khungTai(c, d, tg);
};

export const xepNhip = (c: Ctx, dan: DanCanh, nhip: Nhip[]): NhipDaXep[] => {
  let i = c.i0;
  const i0 = nhip.map((n) => (i = timTrongNhip(c, n, n.neo, i)));
  if (nhip.length && i0[0] !== c.i0) {
    loiNhip(c.id, nhip[0], `nhịp đầu phải neo vào câu mở cảnh ("${c.cau[c.i0].text}")`);
  }
  if (nhip[0]?.lech) loiNhip(c.id, nhip[0], 'nhịp đầu luôn bắt đầu cùng cảnh nên không dùng được lech');
  const tu = nhip.map((n, k) => (k === 0 ? 0 : Math.round((c.cau[i0[k]].start + (n.lech ?? 0)) * c.fps) - c.tu));
  const ds: NhipDaXep[] = [];
  let hienTai = dan;
  nhip.forEach((n, k) => {
    soatTen(c, n, dan);
    const dur = (k + 1 < nhip.length ? tu[k + 1] : c.dur) - tu[k];
    if (dur <= 0) loiNhip(c.id, n, `dài ${dur} khung. Neo của nhịp sau phải muộn hơn, và mọi nhịp phải bắt đầu trước khi hết cảnh`);
    const d: NhipDaXep = {nhip: n, dan: apDoi(hienTai, n), i0: i0[k], tu: tu[k], dur};
    soatNhip(c, d);
    ds.push(d);
    hienTai = ketNhip(c, d);
  });
  return ds;
};

// Chữ và nhãn góc của một nhịp, với số khung thật sự hiện trong nhịp (0 là không kịp hiện). Cùng điều kiện với veThem của khuon.tsx.
// tu, den: khung trong nhịp mà chữ bắt đầu và thôi hiện; lệnh kiểm dùng để soát chỗ nối nhịp.
export type ChuHien = {chu: string; dai: number; tu: number; den: number};
export const chuHien = (c: Ctx, d: NhipDaXep): ChuHien[] => (d.nhip.them ?? []).flatMap((t) => {
  if (t.loai !== 'chu' && t.loai !== 'nhan') return [];
  const tu = Math.max(0, t.tu === undefined ? 0 : khungTai(c, d, t.tu));
  const den = Math.min(d.dur, t.den === undefined ? d.dur : khungTai(c, d, t.den));
  return [{chu: t.loai === 'chu' ? t.chu : `${t.nhan} ${t.giaTri}`, dai: Math.max(0, den - tu), tu, den}];
});

export const dangAn = (d: NhipDaXep, ten: string): boolean => d.nhip.nguoi?.[ten]?.an ?? d.dan.nguoi[ten].an ?? false;

// Hướng nhìn: khai ở nhịp, rồi mang từ trước, không có thì nhìn sang người đứng gần nhất.
export const nhinTai = (c: Ctx, d: NhipDaXep, ten: string, f: number): 1 | -1 => {
  const san = d.nhip.nguoi?.[ten]?.nhin ?? d.dan.nguoi[ten].nhin;
  if (san) return san;
  const x = xTai(c, d, ten, f);
  const lech = Object.keys(d.dan.nguoi).filter((k) => k !== ten && !dangAn(d, k))
    .map((k) => xTai(c, d, k, f) - x).sort((a, b) => Math.abs(a) - Math.abs(b));
  return lech.length && lech[0] < 0 ? -1 : 1;
};

// Hướng chỉ, cũng là bên của tay giơ trong dáng một tay. Chốt một lần ở đầu nhịp để tay không đổi bên khi người đi ngang nhau.
export const huongChi = (c: Ctx, d: NhipDaXep, ten: string): 1 | -1 =>
  d.nhip.nguoi?.[ten]?.chiHuong ?? d.dan.nguoi[ten].chiHuong ?? nhinTai(c, d, ten, 0);

// ---------------------------------------------------------------- tay
// Cổ tay trong hệ người (gốc ở tâm đầu, vai ở (±51, 105), cạp quần 246), có thể kèm khuỷu.
export type DiemTay = [tg: Tg, x: number, y: number] | [tg: Tg, x: number, y: number, kx: number, ky: number];
export type TenTay = 'buong' | 'chong-hong' | 'gio' | 'chi' | 'khoanh' | 'om-dau';

// P là tay bên phải màn hình; tay trái lấy đối xứng nếu không khai T.
// motTay: `tay: '…'` chỉ dùng tay phía đang nhìn, tay kia buông.
export const DANG_TAY: Record<TenTay, {P: Tay; T?: Tay; motTay?: true}> = {
  'buong': {P: {x: 78, y: 274, khuyu: [90, 188]}},
  'chong-hong': {P: {x: 60, y: 234, khuyu: [122, 174]}},
  'gio': {P: {x: 128, y: 50, khuyu: [122, 142], dang: 'xoe'}, motTay: true},
  'chi': {P: {x: 172, y: 126, khuyu: [108, 170], dang: 'chi'}, motTay: true},
  'khoanh': {P: {x: -46, y: 168, khuyu: [90, 190]}, T: {x: 46, y: 202, khuyu: [-90, 194]}},
  'om-dau': {P: {x: 68, y: -28, khuyu: [126, 56]}},
};

const layDang = (ten: TenTay, ben: -1 | 1): Tay => {
  const {P, T} = DANG_TAY[ten];
  if (ben === 1) return P;
  return T ?? {...P, x: -P.x, khuyu: P.khuyu && [-P.khuyu[0], P.khuyu[1]]};
};

// Điểm tay tại một khung, nội suy mềm qua các mốc. Có `ben` thì luôn tính sẵn khuỷu, để khuỷu không lật giữa đường
// khi cổ tay đi từ trong thân ra ngoài; không có `ben` thì chỉ trả khuỷu khi mốc có khai.
export const dienTay = (
  diem: DiemTay[], khungTrongNhip: number, at: (tg: Tg) => number, ben?: -1 | 1,
): {x: number; y: number; khuyu?: Diem} => {
  if (!diem.length) throw new Error('Tay cần ít nhất một mốc [thời điểm, x, y]');
  const ds = diem.map(([tg, x, y, kx, ky]) => {
    const khai: Diem | undefined = kx === undefined || ky === undefined ? undefined : [kx, ky];
    return {f: at(tg), x, y, khuyu: khai ?? (ben && tinhKhuyu(ben, [x, y]).khuyu)};
  }).sort((a, b) => a.f - b.f);
  const cot = (lay: (d: typeof ds[number]) => number) => theoMoc(khungTrongNhip, ds.map((d): Moc[number] => [d.f, lay(d)]));
  if (ben) {
    // Có `ben`: đi giữa hai mốc theo góc vai và góc khuỷu, để cánh tay quay quanh khớp chứ không co giãn.
    const vt = theoMoc(khungTrongNhip, ds.map((d, i): Moc[number] => [d.f, i]));
    const i = Math.min(ds.length - 1, Math.floor(vt));
    const a = ds[i], b = ds[Math.min(ds.length - 1, i + 1)];
    const {x, y, khuyu} = tronTay({x: a.x, y: a.y, khuyu: a.khuyu}, {x: b.x, y: b.y, khuyu: b.khuyu}, vt - i, ben);
    return {x, y, khuyu};
  }
  const kq = {x: cot((d) => d.x), y: cot((d) => d.y)};
  // Mốc thiếu khuỷu mượn khuỷu của mốc có khai.
  const muon = ds.find((d) => d.khuyu)?.khuyu;
  return muon ? {...kq, khuyu: [cot((d) => (d.khuyu ?? muon)[0]), cot((d) => (d.khuyu ?? muon)[1])]} : kq;
};

// Cánh tay theo hai khớp: góc và độ dài đốt trên (vai tới khuỷu), góc gập và độ dài đốt dưới (khuỷu tới cổ tay).
const VAI: Diem = [51, 105];
const haiKhop = (t: Tay, ben: -1 | 1) => {
  const [kx, ky] = t.khuyu ?? tinhKhuyu(ben, [t.x, t.y]).khuyu;
  const g1 = Math.atan2(ky - VAI[1], kx - VAI[0] * ben);
  return {g1, d1: Math.hypot(kx - VAI[0] * ben, ky - VAI[1]), gap: Math.atan2(t.y - ky, t.x - kx) - g1, d2: Math.hypot(t.x - kx, t.y - ky)};
};
const gocGan = (g: number) => Math.atan2(Math.sin(g), Math.cos(g));   // đưa hiệu hai góc về (-π, π]
// Dáng tay ở giữa a và b (k từ 0 đến 1): nội suy góc vai và góc gập khuỷu, nên tay vung thành cung và hai đốt giữ độ dài.
// Đi thẳng cổ tay và khuỷu từ điểm này sang điểm kia thì giữa đường cánh tay ngắn lại rồi dài ra.
export const tronTay = (a: Tay, b: Tay, k: number, ben: -1 | 1): Tay => {
  const dang = (k < 0.5 ? a : b).dang;
  if (k <= 0) return {...a, khuyu: a.khuyu ?? tinhKhuyu(ben, [a.x, a.y]).khuyu, dang};
  if (k >= 1) return {...b, khuyu: b.khuyu ?? tinhKhuyu(ben, [b.x, b.y]).khuyu, dang};
  const p = haiKhop(a, ben), q = haiKhop(b, ben);
  const g1 = p.g1 + gocGan(q.g1 - p.g1) * k, g2 = g1 + p.gap + gocGan(q.gap - p.gap) * k;
  const d1 = tron(p.d1, q.d1, k), d2 = tron(p.d2, q.d2, k);
  const kx = VAI[0] * ben + d1 * Math.cos(g1), ky = VAI[1] + d1 * Math.sin(g1);
  return {x: kx + d2 * Math.cos(g2), y: ky + d2 * Math.sin(g2), khuyu: [kx, ky], dang};
};

export type TuThe = {tayT: Tay; tayP: Tay; quay: number; ngaDau: number; nghieng: number; goi: number};

const tayCua = (c: Ctx, d: NhipDaXep, ten: string, ben: -1 | 1, f: number): Tay => {
  const ct: ChiTiet = d.nhip.nguoi?.[ten] ?? {};
  const st = d.dan.nguoi[ten];
  const o = ben === 1 ? 'tayP' : 'tayT';
  const dangRieng: DangTay | undefined = ct.dangTay ?? st.dangTay;
  const khai = ct[o] ?? ct.tay ?? st[o] ?? st.tay ?? 'buong';
  if (Array.isArray(khai)) return {...dienTay(khai, f, (tg) => khungTai(c, d, tg), ben), dang: dangRieng};
  // Dáng một tay ghi qua `tay` thì tay kia buông; ghi thẳng tayT, tayP thì đúng tay đó.
  const quaTay = !(ct[o] ?? (ct.tay ? undefined : st[o]));
  const dung: TenTay = quaTay && DANG_TAY[khai].motTay && huongChi(c, d, ten) !== ben ? 'buong' : khai;
  const tay = layDang(dung, ben);
  return {
    ...tay,
    khuyu: tay.khuyu ?? tinhKhuyu(ben, [tay.x, tay.y]).khuyu,
    dang: (dung === 'buong' ? undefined : dangRieng) ?? tay.dang,
  };
};

const CHUYEN = 0.3;   // giây chuyển dáng ở đầu nhịp
const tron = (a: number, b: number, k: number) => a + (b - a) * k;

// Dáng của một người ở khung f của nhịp k. Đầu nhịp thì chuyển mềm từ dáng cuối nhịp trước.
export const tuTheTai = (c: Ctx, ds: NhipDaXep[], k: number, ten: string, f: number): TuThe => {
  const d = ds[k];
  const st = d.dan.nguoi[ten];
  const ct: ChiTiet = d.nhip.nguoi?.[ten] ?? {};
  const moi: TuThe = {
    tayT: tayCua(c, d, ten, -1, f), tayP: tayCua(c, d, ten, 1, f),
    quay: ct.quay ?? st.quay ?? 1, ngaDau: ct.ngaDau ?? st.ngaDau ?? 0,
    nghieng: ct.nghieng ?? st.nghieng ?? 0, goi: ct.goi ?? st.goi ?? 0,
  };
  const p = f / Math.round(CHUYEN * c.fps);
  if (k === 0 || p >= 1 || ds[k - 1].nhip.vang || dangAn(ds[k - 1], ten)) return moi;
  const cu = tuTheTai(c, ds, k - 1, ten, ds[k - 1].dur);
  const e = ease(p);
  const so = (o: 'quay' | 'ngaDau' | 'nghieng' | 'goi') => tron(cu[o], moi[o], e);
  return {
    tayT: tronTay(cu.tayT, moi.tayT, e, -1), tayP: tronTay(cu.tayP, moi.tayP, e, 1),
    quay: so('quay'), ngaDau: so('ngaDau'), nghieng: so('nghieng'), goi: so('goi'),
  };
};

// ---------------------------------------------------------------- máy quay
// Độ sâu các lớp của Canh. Luôn chừa chỗ cho đủ bốn lớp, kể cả khi cảnh không dùng `sau`, `truoc`.
const LOP = [0.75, 0.9, 1, 1.25];
const DU_PHONG = 0.5;   // chừa nửa đơn vị cho sai số làm tròn

// Độ dời xa nhất ở độ phóng s mà không lớp nào lộ mép (cùng điều kiện với kiemMay).
const doiToiDa = (s: number, giua: number) =>
  Math.max(0, Math.min(...LOP.map((d) => (giua + DU - giua / lopTai({s, x: 0, y: 0}, d).s) / d)) - DU_PHONG);

const kepMay = ({s, x, y}: May): May => {
  const kep = (v: number, giua: number) => {
    const xa = doiToiDa(s, giua);
    return Math.max(-xa, Math.min(xa, v));
  };
  return {s, x: kep(x, GIUA_X), y: kep(y, GIUA_Y)};
};

// Máy ở độ phóng s nhắm vào một điểm của cảnh, kẹp trong giới hạn bối cảnh.
// ro: tâm do người viết đặt, đưa hẳn vào giữa khung; không thì chỉ kéo nhẹ, phóng càng lớn kéo càng nhiều, từ 1,3 là hẳn giữa.
const nhamMay = (s: number, [x, y]: Diem, ro: boolean): May => {
  const keo = ro ? 1 : Math.min(1, Math.max(0, s - 1) / 0.3);
  return kepMay({s, x: (x - GIUA_X) * keo, y: (y - GIUA_Y) * keo});
};

// Mốc máy ở tiến độ p (0..1) trên đường từ a tới b. Trả về một mốc cho đúng khung đang vẽ, vì nội suy tâm của MocMay
// giữa hai độ phóng khác nhau làm điểm nhắm vọt ra ngoài đường thẳng.
export const mocGiua = (a: May, b: May, p: number): MocMay => {
  const e = ease(p);
  let s = tron(a.s, b.s, e);
  if (Math.abs(s - 1) < 1e-4) s = 1.0001;   // ở đúng 1 thì MocMay không dời được
  const tam = (doi: number, giua: number) => giua + (doi * s) / (s - 1);
  return [0, s, tam(tron(a.x, b.x, e), GIUA_X), tam(tron(a.y, b.y, e), GIUA_Y)];
};

// Cú phóng từ phong[0] tới phong[1], nhắm từ diem0 tới diem1 (tọa độ cảnh).
export const tamMay = (phong: [number, number], diem0: Diem, diem1: Diem, p: number, ro: boolean): MocMay =>
  mocGiua(nhamMay(phong[0], diem0, ro), nhamMay(phong[1], diem1, ro), p);

const TROI = 0;   // nhịp mặc định đứng máy; muốn máy đi thì khai phong (đẩy, lùi) hoặc tamDen (lướt)

// Máy ở đầu và cuối một nhịp khung rộng. Nhịp không khai phong, tam thì đi tiếp từ khung cuối của nhịp khung rộng liền trước
// giữ nguyên độ phóng và chỗ nhắm, chỉ trôi thêm TROI: ra nếu đang phóng từ 1,06 trở lên, vào nếu chưa tới.
// Khai một trong hai, hoặc đứng sau cận mặt, cận vật, màn con số, thì mở khung mới.
// diemNhin: điểm nhìn mặc định của một nhịp ở khung f, độ phóng s.
export const dauCuoiMay = (
  ds: NhipDaXep[], k: number, diemNhin: (d: NhipDaXep, f: number, s: number) => Diem,
): [May, May] => {
  const d = ds[k];
  const {may} = d.nhip;
  if (Array.isArray(may)) return [mayTai(may, 0), mayTai(may, d.dur)];
  if ('mat' in may) throw new Error('dauCuoiMay chỉ dùng cho nhịp khung rộng');
  const {phong, tam, tamDen} = may;
  const nham = (s: number, f: number) => nhamMay(s, (f > 0 ? tamDen : undefined) ?? tam ?? diemNhin(d, f, s), !!tam);
  const truoc = ds[k - 1]?.nhip;
  if (!phong && !tam && truoc && !truoc.vang && !('mat' in truoc.may)) {
    const dau = dauCuoiMay(ds, k - 1, diemNhin)[1];
    const s = dau.s >= 1 + TROI - 1e-6 ? Math.max(1, dau.s - TROI) : dau.s + TROI;
    return [dau, kepMay({...dau, s})];
  }
  const [s0, s1] = phong ?? [1, 1 + TROI];
  return [nham(s0, 0), nham(s1, d.dur)];
};

// ---------------------------------------------------------------- chữ trên màn hình
const LE = 96;   // lề ngang an toàn, như AN_TOAN của chu.tsx

// Bề rộng tối đa của dòng chữ căn giữa ở x, để không chạm lề nào.
export const rongChu = (x: number, rong = Infinity): number => {
  const vua = 2 * Math.min(x - LE, YOUTUBE.width - LE - x);
  if (vua <= 0) throw new Error(`Chữ đặt ở x = ${x}, ngoài lề an toàn (${LE} đến ${YOUTUBE.width - LE})`);
  return Math.min(rong, vua);
};

// Tâm dọc của dòng chữ cỡ co, kẹp để dấu trên chữ hoa và chân chữ không ra khỏi khung.
export const yChu = (y: number, co: number): number =>
  Math.max(co * 0.8, Math.min(YOUTUBE.height - co * 0.6, y));

// Mực trên nền sáng, trắng trên nền đậm. nen: #RGB hoặc #RRGGBB; dạng khác thì dùng mực.
export const mauChuTren = (nen: string): string => {
  const hex = /^#[\da-f]{3}$/i.test(nen) ? nen.replace(/[\da-f]/gi, '$&$&') : nen;
  const so = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(hex);
  if (!so) return MAU.muc;
  const [r, g, b] = so.slice(1).map((v) => (parseInt(v, 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? MAU.muc : MAU.trang;
};
