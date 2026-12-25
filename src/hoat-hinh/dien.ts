// Phần tính của bộ chạy nhịp: xếp nhịp theo câu kể, trạng thái mang từ nhịp này sang nhịp sau, dáng tay, tâm máy quay.
// File này không có JSX để `node --test` nhập thẳng được. Kiểu của dàn cảnh và nhịp nằm ở nhip.tsx.
import {tinhKhuyu, type Diem} from '../hinh/nguoi/khuyu.ts';
import type {DangTay, Tay} from '../hinh/nguoi/kieu.ts';
import {DU, YOUTUBE} from '../types.ts';
import {timCau, type Ctx} from './cau.ts';
import {GIUA_X, GIUA_Y, lopTai, type MocMay} from './may.ts';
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
  try {
    return timCau(c.cau, neo, tu);
  } catch (loi) {
    return loiNhip(c.id, n, (loi as Error).message);
  }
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

export const xepNhip = (c: Ctx, dan: DanCanh, nhip: Nhip[]): NhipDaXep[] => {
  let i = c.i0;
  const i0 = nhip.map((n) => (i = timTrongNhip(c, n, n.neo, i)));
  const tu = nhip.map((n, k) => (k === 0 ? 0 : Math.round((c.cau[i0[k]].start + (n.lech ?? 0)) * c.fps) - c.tu));
  const ds: NhipDaXep[] = [];
  let hienTai = dan;
  nhip.forEach((n, k) => {
    soatTen(c, n, dan);
    const dur = (k + 1 < nhip.length ? tu[k + 1] : c.dur) - tu[k];
    if (dur <= 0) loiNhip(c.id, n, `dài ${dur} khung. Neo của nhịp sau phải muộn hơn, và mọi nhịp phải bắt đầu trước khi hết cảnh`);
    const d: NhipDaXep = {nhip: n, dan: apDoi(hienTai, n), i0: i0[k], tu: tu[k], dur};
    ds.push(d);
    hienTai = ketNhip(c, d);
  });
  return ds;
};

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
  const kq = {x: cot((d) => d.x), y: cot((d) => d.y)};
  // Mốc thiếu khuỷu mượn khuỷu của mốc có khai.
  const muon = ds.find((d) => d.khuyu)?.khuyu;
  return muon ? {...kq, khuyu: [cot((d) => (d.khuyu ?? muon)[0]), cot((d) => (d.khuyu ?? muon)[1])]} : kq;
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
  const phia = ct.chiHuong ?? st.chiHuong ?? nhinTai(c, d, ten, f);
  const dung: TenTay = quaTay && DANG_TAY[khai].motTay && phia !== ben ? 'buong' : khai;
  const tay = layDang(dung, ben);
  return {
    ...tay,
    khuyu: tay.khuyu ?? tinhKhuyu(ben, [tay.x, tay.y]).khuyu,
    dang: (dung === 'buong' ? undefined : dangRieng) ?? tay.dang,
  };
};

const CHUYEN = 0.3;   // giây chuyển dáng ở đầu nhịp
const tron = (a: number, b: number, k: number) => a + (b - a) * k;
const tronTay = (a: Tay, b: Tay, k: number): Tay => ({
  x: tron(a.x, b.x, k), y: tron(a.y, b.y, k),
  khuyu: a.khuyu && b.khuyu && [tron(a.khuyu[0], b.khuyu[0], k), tron(a.khuyu[1], b.khuyu[1], k)],
  dang: (k < 0.5 ? a : b).dang,
});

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
    tayT: tronTay(cu.tayT, moi.tayT, e), tayP: tronTay(cu.tayP, moi.tayP, e),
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

// Mốc máy ở tiến độ p (0..1) của một cú phóng từ phong[0] tới phong[1], nhắm từ diem0 tới diem1 (tọa độ cảnh).
// ro: tâm do người viết đặt, đưa hẳn vào giữa khung; không thì chỉ kéo nhẹ, phóng càng lớn kéo càng nhiều, từ 1,3 là hẳn giữa.
// Quá giới hạn bối cảnh thì kẹp lại. Trả về một mốc cho đúng khung đang vẽ, vì nội suy tâm của MocMay
// giữa hai độ phóng khác nhau làm điểm nhắm vọt ra ngoài đường thẳng.
export const tamMay = (phong: [number, number], diem0: Diem, diem1: Diem, p: number, ro: boolean): MocMay => {
  const doi = (s: number, diem: number, giua: number) => {
    const keo = ro ? 1 : Math.min(1, Math.max(0, s - 1) / 0.3);
    const xa = doiToiDa(s, giua);
    return Math.max(-xa, Math.min(xa, (diem - giua) * keo));
  };
  const e = ease(p);
  let s = tron(phong[0], phong[1], e);
  if (Math.abs(s - 1) < 1e-4) s = 1.0001;   // ở đúng 1 thì MocMay không dời được
  const tam = (truc: 0 | 1, giua: number) =>
    giua + (tron(doi(phong[0], diem0[truc], giua), doi(phong[1], diem1[truc], giua), e) * s) / (s - 1);
  return [0, s, tam(0, GIUA_X), tam(1, GIUA_Y)];
};

// ---------------------------------------------------------------- chữ trên màn hình
const LE = 96;   // lề ngang an toàn, như AN_TOAN của chu.tsx

// Bề rộng tối đa của dòng chữ căn giữa ở x, để không chạm lề nào.
export const rongChu = (x: number, rong = Infinity): number => {
  const vua = 2 * Math.min(x - LE, YOUTUBE.width - LE - x);
  if (vua <= 0) throw new Error(`Chữ đặt ở x = ${x}, ngoài lề an toàn (${LE} đến ${YOUTUBE.width - LE})`);
  return Math.min(rong, vua);
};
