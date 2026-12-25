// Đồ phụ chỉ dùng trong wi001: người vẽ tay ngoài dàn cảnh, mí mắt, bong bóng thoại, bàn, đường trống.
import {useId, type ReactNode} from 'react';
import {Chu} from '../../hinh/chu';
import {Duong, Hop, Net, Nhom, Oval} from '../../hinh/co-so';
import {clamp, spring, TAU} from '../../hinh/dong';
import {DU} from '../../hinh/khung-hinh';
import {BONG, MAU, SANG} from '../../hinh/mau';
import {tinhKhuyu} from '../../hinh/nguoi/khuyu';
import type {Tay} from '../../hinh/nguoi/kieu';
import {DAU_DEN_DAT, Nguoi, type NguoiProps} from '../../hinh/nguoi/Nguoi';
import {DOAN, type TenVai, type Vai} from '../../hinh/nguoi/vai';
import {DANG_TAY, nhinTai, tuTheTai, xTai, type TenTay} from '../../hoat-hinh/dien';
import type {NhipNay} from '../../hoat-hinh/nhip';
import {YOUTUBE} from '../../types';

export const DEM = '#20265A';
export const RONG = {x: -DU, w: YOUTUBE.width + 2 * DU};

// ---------------------------------------------------------------- người
type DauProps = {vai: TenVai; x: number; y: number; s: number; t: number; nhin?: 1 | -1; ngaDau?: number; nghieng?: number};

// Hệ tọa độ của đầu (gốc ở tâm đầu), lặp lại đúng các phép dời của Nguoi và Mat để đồ gắn vào đầu không trôi.
export const GanDau: React.FC<DauProps & {children: ReactNode}> = ({vai: ten, x, y, s, t, nhin = 1, ngaDau = 0, nghieng = 0, children}) => {
  const vai: Vai = DOAN[ten];
  return (
    <Nhom x={x} y={y - DAU_DEN_DAT * s} s={s}>
      <Nhom x={241 * Math.sin(nghieng)} y={Math.sin(3 * t + vai.pha) * 1.9 + 241 * (1 - Math.cos(nghieng))} xoay={nghieng}>
        <Nhom x={0} y={1 + 1.8 * Math.sin(t * 3 + vai.pha)} xoay={ngaDau + 0.018 * Math.sin(t * 3 + vai.pha)}>
          <g transform={`scale(${nhin * (vai.nu ? 0.87 : 0.82)} 1)`}>{children}</g>
        </Nhom>
      </Nhom>
    </Nhom>
  );
};

// Hoành độ hai mắt trong hệ đầu.
export const HAI_MAT = [-7.2, 35.8];
// Mí mắt sụp và quầng thâm. mat: vẽ cho mắt nào (mắt bị tay che thì bỏ). mi: 0 (mở) đến 1 (nhắm).
export const MiMat: React.FC<DauProps & {mi?: number; tham?: boolean; mat?: number[]}> = ({mi = 0, tham = true, mat = HAI_MAT, ...dau}) => {
  const vai: Vai = DOAN[dau.vai];
  const mep = -3 + 11 * clamp(mi);
  return (
    <GanDau {...dau}>
      {mat.map((x) => (
        <g key={x}>
          {tham ? <Duong d={`M${x - 8} 11Q${x} 17 ${x + 8} 11`} mau="#4B2F6B66" day={4.5} /> : null}
          {mi > 0.02 ? (
            <>
              <Duong d={`M${x - 8} ${mep}Q${x - 7} -5 ${x} -5Q${x + 7} -5 ${x + 8} ${mep}Q${x} ${mep + 2.5} ${x - 8} ${mep}Z`} mau={vai.ma} />
              <Duong d={`M${x - 8} ${mep}Q${x} ${mep + 2.5} ${x + 8} ${mep}`} mau={MAU.muc} day={2.2} />
            </>
          ) : null}
        </g>
      ))}
    </GanDau>
  );
};

// Mí mắt cho một người của dàn cảnh, bám theo dáng khuôn đang vẽ.
export const MiCua = (n: NhipNay, ten: string, mi: number, tham = true) => {
  const d = n.ds[n.k];
  const st = d.dan.nguoi[ten];
  const {ngaDau, nghieng} = tuTheTai(n.canh, n.ds, n.k, ten, n.khung);
  return (
    <MiMat vai={st.vai} x={xTai(n.canh, d, ten, n.khung)} y={st.y ?? d.dan.y} s={st.s ?? d.dan.s ?? 1.4} t={n.tCanh}
      nhin={nhinTai(n.canh, d, ten, n.khung)} ngaDau={ngaDau} nghieng={nghieng} mi={mi} tham={tham} />
  );
};

export const dang = (ten: TenTay, ben: 1 | -1): Tay => {
  const {P, T} = DANG_TAY[ten];
  if (ben === 1) return P;
  return T ?? {...P, x: -P.x, khuyu: P.khuyu && [-P.khuyu[0], P.khuyu[1]]};
};

// Chuyển tay từ dáng a sang dáng b trong 0,3 giây, bắt đầu ở giây tu của nhịp.
// dai: số giây đổi dáng. Đường đi vào chậm, ra chậm để tay không giật ở hai đầu.
export const doiDang = (n: NhipNay, a: TenTay, b: TenTay, tu: number, dai = 0.3): {tayT: Tay; tayP: Tay} => {
  const u0 = n.gt([[tu, 0], [tu + dai, 1]]);
  const k = u0 * u0 * (3 - 2 * u0);
  const tron = (ben: 1 | -1): Tay => {
    const [d, c] = [dang(a, ben), dang(b, ben)];
    const [kd, kc] = [tinhKhuyu(ben, [d.x, d.y], d.khuyu).khuyu, tinhKhuyu(ben, [c.x, c.y], c.khuyu).khuyu];
    const l = (u: number, v: number) => u + (v - u) * k;
    return {x: l(d.x, c.x), y: l(d.y, c.y), khuyu: [l(kd[0], kc[0]), l(kd[1], kc[1])], dang: k < 0.5 ? d.dang : c.dang};
  };
  return {tayT: tron(-1), tayP: tron(1)};
};

// Diễn viên đứng ngoài dàn cảnh, cho các nhịp canVat có nền riêng. trai, phai: tên dáng của từng tay.
type DvProps = Omit<NguoiProps, 'doCam'> & {trai?: TenTay; phai?: TenTay; mi?: number; tham?: boolean; mat?: number[]; cam?: ReactNode; camBen?: 'T' | 'P'};
export const Dv: React.FC<DvProps> = ({trai = 'buong', phai = 'buong', mi, tham, mat, cam, camBen = 'P', tayT = dang(trai, -1), tayP = dang(phai, 1), s = 1.4, ...p}) => (
  <>
    <Nguoi {...p} s={s} tayT={tayT} tayP={tayP} doCam={cam ? <Nhom x={(camBen === 'T' ? tayT : tayP).x} y={(camBen === 'T' ? tayT : tayP).y}>{cam}</Nhom> : undefined} />
    {mi !== undefined || tham ? <MiMat {...p} s={s} mi={mi} tham={tham ?? false} mat={mat} /> : null}
  </>
);
// Cỡ và chỗ đứng để mặt to bằng khuôn cận mặt.
export const CAN = {s: 3.64, y: 2229};

export const SaoQuay: React.FC<{t: number}> = ({t}) => (
  <>
    {[0, 1, 2, 3].map((i) => {
      const a = t * 2.6 + (i * TAU) / 4;
      return (
        <Nhom key={i} x={84 * Math.cos(a)} y={-66 + 14 * Math.sin(a)} s={0.5 + 0.14 * Math.sin(a)} xoay={a}>
          <Duong d="M0 -28L8 -9L28 -9L13 5L17 25L0 15L-17 25L-13 5L-28 -9L-8 -9Z" mau={i % 2 ? MAU.vang : MAU.trang} />
        </Nhom>
      );
    })}
  </>
);

// ---------------------------------------------------------------- chữ gắn vào cảnh
export const The: React.FC<{x: number; y: number; w: number; h?: number; chu: string; co: number; mau?: string; nen?: string; xoay?: number; s?: number}> = ({
  x, y, w, h = 120, chu, co, mau = MAU.muc, nen = MAU.trang, xoay = 0, s = 1,
}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-w / 2 + 6} y={-h / 2 + 9} w={w} h={h} mau={BONG} r={16} />
    <Hop x={-w / 2} y={-h / 2} w={w} h={h} mau={nen} r={16} />
    <Chu chu={chu} x={0} y={0} co={co} net={900} mau={mau} can="middle" rongToiDa={w - 44} giua />
  </Nhom>
);

// Bong bóng thoại; (x, y) là đầu nhọn ở cạnh miệng, thân lệch (dx, dy) so với đó. t: giây từ lúc hiện.
export const BongThoai: React.FC<{x: number; y: number; dx: number; dy: number; w: number; h?: number; chu: string[]; co: number; mau?: string; t: number}> = ({
  x, y, dx, dy, w, h = 130, chu, co, mau = MAU.muc, t,
}) => (
  <Nhom x={x} y={y} s={spring(t)}>
    <Hop x={dx - w / 2 + 6} y={dy - h / 2 + 9} w={w} h={h} mau={BONG} r={h / 2.4} />
    <Duong d={`M0 0L${dx * 0.55 - 34} ${dy}H${dx * 0.55 + 34}Z`} mau={MAU.trang} />
    <Hop x={dx - w / 2} y={dy - h / 2} w={w} h={h} mau={MAU.trang} r={h / 2.4} />
    {chu.map((c, i) => (
      <Chu key={c} chu={c} x={dx} y={dy + (i - (chu.length - 1) / 2) * co * 1.15} co={co} net={900} mau={mau} can="middle" rongToiDa={w - 50} giua />
    ))}
  </Nhom>
);

// ---------------------------------------------------------------- đồ và nền
// Bàn phủ khăn của hội thi; (x, y) là giữa chân bàn, mặt bàn ở y - 310.
export const BanHoiThi: React.FC<{x: number; y: number; w: number; mau: string; chu: string}> = ({x, y, w, mau, chu}) => (
  <Nhom x={x} y={y}>
    <Hop x={-w / 2} y={-4} w={w} h={14} mau={BONG} r={7} />
    <Hop x={-w / 2 + 14} y={-300} w={w - 28} h={298} mau={mau} />
    <Hop x={-w / 2 + 14} y={-286} w={w - 28} h={18} mau={BONG} />
    <Hop x={-w / 2} y={-310} w={w} h={28} mau={MAU.kem} r={6} />
    <Hop x={-w / 2 + 60} y={-216} w={w - 120} h={136} mau={MAU.trang} r={10} />
    <Chu chu={chu} x={0} y={-148} co={66} net={900} mau={MAU.muc} can="middle" rongToiDa={w - 180} giua />
  </Nhom>
);

// Tường và sàn một màu, cho các nhịp minh họa. Mặt sàn chỗ chân đứng: y = 1010.
export const Phang: React.FC<{tuong: string; san: string}> = ({tuong, san}) => (
  <>
    <Hop {...RONG} y={-DU} h={1157} mau={tuong} />
    <Hop {...RONG} y={957} h={YOUTUBE.height + DU - 957} mau={san} />
    <Hop {...RONG} y={941} h={16} mau={BONG} />
  </>
);

// Đường trống ban ngày; quang: quãng đã đi (đơn vị hình), làm vạch đường, cây và đồi lùi về sau. Bánh xe ở y = 900.
export const DuongTrong: React.FC<{quang: number}> = ({quang}) => {
  const lap = (dai: number, toc: number) => -((quang * toc) % dai);
  return (
    <>
      <Hop {...RONG} y={-DU} h={YOUTUBE.height + 2 * DU} mau={MAU.troi} />
      {[0, 1, 2, 3, 4].map((i) => <Oval key={i} x={i * 700 - 200 + lap(700, 0.12)} y={760} rx={480} ry={230} mau="#A9CC7C" />)}
      <Hop {...RONG} y={690} h={YOUTUBE.height + DU - 690} mau={MAU.co} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Nhom key={i} x={i * 640 - 200 + lap(640, 0.45)} y={742}>
          <Oval x={0} y={0} rx={70} ry={9} mau={BONG} />
          <Hop x={-11} y={-90} w={22} h={90} mau={MAU.go} />
          <Oval x={0} y={-150} rx={72} ry={84} mau="#519748" />
          <Oval x={-18} y={-172} rx={42} ry={48} mau="#68AB49" />
        </Nhom>
      ))}
      <Hop {...RONG} y={786} h={210} mau={MAU.thep} />
      <Hop {...RONG} y={786} h={12} mau={BONG} />
      <Hop {...RONG} y={776} h={14} mau={MAU.da} />
      <Hop {...RONG} y={986} h={14} mau={MAU.da} />
      {Array.from({length: 11}, (_, i) => <Hop key={i} x={i * 260 - 260 + lap(260, 1)} y={934} w={140} h={14} mau={MAU.trang} />)}
    </>
  );
};

// Khói bốc từ đỉnh đầu, gốc ở giữa đỉnh đầu.
export const Khoi: React.FC<{t: number}> = ({t}) => (
  <>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const k = (t * 0.7 + i / 6) % 1;
      return <Oval key={i} x={(i % 2 ? 1 : -1) * (12 + 26 * k)} y={-64 - 70 * k} rx={(9 + 15 * k) * Math.min(1, (1 - k) * 3)} ry={(8 + 13 * k) * Math.min(1, (1 - k) * 3)} mau={i % 3 ? '#E6E5DE' : MAU.trang} />;
    })}
  </>
);

export const VoLang: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Nhom x={x} y={y} s={s}>
    <ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke={MAU.thanToi} strokeWidth={46} />
    <ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke={SANG} strokeWidth={14} />
    <Net x1={-280} y1={20} x2={280} y2={20} mau={MAU.thanToi} day={42} />
    <Oval x={0} y={20} rx={78} ry={66} mau={MAU.thep} />
  </Nhom>
);

// Người lái, chỉ thấy đầu qua cửa kính trước của XeHoi; cùng x, y, s với xe.
export const TaiXe: React.FC<{x: number; y: number; s: number; t: number; mi: number; ngaDau: number}> = ({x, y, s, t, mi, ngaDau}) => {
  const id = useId();
  return (
    <Nhom x={x} y={y} s={s}>
      <clipPath id={id}><path d="M-10 -232H44Q74 -230 128 -146H-10Z" /></clipPath>
      <g clipPath={`url(#${id})`}><Dv vai="ban-toc-dung" ao="aoThun" may={mi === 1 ? 'lo' : 'thuong'} x={34} y={92} s={0.55} t={t} nhin={1} nuaNguoi mi={mi} tham ngaDau={ngaDau} /></g>
    </Nhom>
  );
};
