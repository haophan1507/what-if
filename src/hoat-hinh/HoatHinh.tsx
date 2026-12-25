// Composition "HoatHinh": dựng các cảnh của một tập theo mốc câu. Mỗi lần render chỉ một vài cảnh (props canh),
// lệnh xuất nối các clip và ghép audio.
import {isValidElement, type ComponentProps, type ReactNode} from 'react';
import {AbsoluteFill, Sequence, staticFile, type CalculateMetadataFunction} from 'remotion';
import {Audio} from '@remotion/media';
import {TAP} from '../tap';
import {FPS} from '../types';
import {CanhCtx, chiaCanh, type Cau} from './cau';
import {chuHien, xepNhip, type ChuHien} from './dien';
import {CanhNhip} from './nhip';

export type HoatHinhProps = {
  ma: string;
  canh: number[]; // id cảnh cần dựng; rỗng = tất cả
  giong: string; // audio nghe thử trong Studio (giọng tạm hoặc giọng thật), trong public/
  amThanh: boolean; // false khi render từng cảnh (audio ghép sau)
  cau: Cau[]; // rỗng thì calculateMetadata đọc public/<mã>/cau.json
  // calculateMetadata điền: các cảnh được chọn, ch là chương, tu và den là khung tính từ đầu audio. Lệnh xuất đọc danh sách này.
  // nhip: cách bộ chạy xếp nhịp (tu tính từ đầu cảnh), hoặc câu báo lỗi nếu không đọc được. Bảng xem nhịp dùng.
  khoang?: {id: number; ten: string; ch: number; tu: number; den: number; nhip: NhipXem[] | string}[];
};
// chu: các dòng chữ và nhãn góc khai trong `them`, dai là số khung thật sự hiện.
// vang: nhịp không vẽ người (cận vật, màn con số). may: máy như KHAI trong mã, cho lệnh kiểm soát chỗ nối nhịp.
export type MayXem = {mat?: true; coDinh?: true; phong?: [number, number]; tam?: [number, number]};
export type NhipXem = {neo: string; ten: string; tu: number; dai: number; chu: ChuHien[]; vang: boolean; may: MayXem};
const mayXem = (m: ComponentProps<typeof CanhNhip>['nhip'][number]['may']): MayXem =>
  Array.isArray(m) ? {coDinh: true} : 'mat' in m ? {mat: true} : {phong: m.phong, tam: m.tam};

const chon = (p: HoatHinhProps, fps: number) => {
  const tap = TAP[p.ma];
  if (!tap) throw new Error(`Chưa có dữ liệu cảnh cho ${p.ma} trong src/tap/`);
  const khoang = chiaCanh(p.cau, tap.canh, fps);
  return khoang.map((k, j) => ({...k, def: tap.canh[j]})).filter((k) => !p.canh.length || p.canh.includes(k.id));
};

// Lỗi trả thành chữ, không ném: cảnh đang dựng dở không chặn việc xuất các cảnh khác.
const docNhip = (k: ReturnType<typeof chon>[number], cau: Cau[]): NhipXem[] | string => {
  try {
    const e = (k.def.C as (p: object) => ReactNode)({});
    // Bọc thêm (Sequence, context) có thể dời giờ mà ở đây không thấy, nên chỉ nhận CanhNhip trần.
    if (!isValidElement(e) || e.type !== CanhNhip) return `Cảnh ${k.id}: component của cảnh phải trả thẳng <CanhNhip …/>, không bọc trong thẻ khác`;
    const c = e.props as ComponentProps<typeof CanhNhip>;
    const ctx = {cau, id: k.id, i0: k.i0, tu: k.tu, dur: k.den - k.tu, fps: FPS};
    return xepNhip(ctx, c.dan, c.nhip)
      .map((d) => ({neo: d.nhip.neo, ten: d.nhip.ten, tu: d.tu, dai: d.dur, chu: chuHien(ctx, d), vang: !!d.nhip.vang, may: mayXem(d.nhip.may)}));
  } catch (loi) {
    return `Cảnh ${k.id}: không đọc được nhịp: ${(loi as Error).message}`;
  }
};

export const tinhHoatHinh: CalculateMetadataFunction<HoatHinhProps> = async ({props}) => {
  // props.cau có sẵn (truyền từ script, ví dụ mốc câu bản cũ để soát hình) thì dùng luôn, không đọc cau.json
  let cau: Cau[] = props.cau ?? [];
  if (!cau.length) {
    const r = await fetch(staticFile(`${props.ma}/cau.json`));
    if (!r.ok) throw new Error(`Thiếu public/${props.ma}/cau.json: chạy node scripts/moc-cau.mjs ${props.ma} --giong-tam (giọng máy, miễn phí), hoặc --giong-that nếu đã có giọng thật trong episodes/<tập>/audio/`);
    cau = await r.json();
  }
  const ds = chon({...props, cau}, FPS);
  const dai = ds.reduce((a, k) => a + k.den - k.tu, 0);
  const khoang = ds.map((k) => ({id: k.id, ten: k.def.ten, ch: cau[k.i0].ch, tu: k.tu, den: k.den, nhip: docNhip(k, cau)}));
  return {props: {...props, cau, khoang}, durationInFrames: Math.max(1, dai)};
};

export const HoatHinh: React.FC<HoatHinhProps> = (p) => {
  const ds = chon(p, FPS);
  let o = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {ds.map((k) => {
        const from = o; o += k.den - k.tu;
        const C = k.def.C;
        return (
          <Sequence key={k.id} from={from} durationInFrames={k.den - k.tu} name={`Cảnh ${k.id}: ${k.def.ten}`}>
            <CanhCtx.Provider value={{cau: p.cau, id: k.id, i0: k.i0, tu: k.tu, dur: k.den - k.tu, fps: FPS}}>
              <C />
            </CanhCtx.Provider>
            {p.amThanh ? <Audio src={staticFile(p.giong)} trimBefore={k.tu} trimAfter={k.den} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
