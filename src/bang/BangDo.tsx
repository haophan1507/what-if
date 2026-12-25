// Bảng duyệt đạo cụ: BangDo<N> vẽ trạng thái mẫu của mọi món (mau-do.ts), theo nhóm, 15 ô một trang;
// món có tham số hiện ở hai mức. BangDoGhep gom các ô ghép tay với người hoặc với món khác.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {Chu} from '../hinh/chu';
import {Hop, Nhom} from '../hinh/co-so';
import {BanTayLon, CHO_CAT, DauCat, LuoiThatNut} from '../hinh/do/do-co-the';
import {BienCam} from '../hinh/do/do-ky-hieu';
import {AoChoang, BongLa, CanhCua, SongDang} from '../hinh/do/do-minh-hoa';
import {CocCaPhe, Khoai, LyNuoc} from '../hinh/do/do-quan-nuoc';
import {DongHoBamGio, DongHoCat} from '../hinh/do/do-thoi-gian';
import {DO, NHOM_DO, type TenDo} from '../hinh/do/ds-do';
import {MAU_DO} from '../hinh/do/mau-do.ts';
import {GOI, NHOM_CHUNG} from '../hinh/goi.ts';
import {MAU} from '../hinh/mau';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';
import {chiaTrang} from './chia-trang.ts';
import {KhungBang, Nhan} from './khung';

const RONG = 364, CAO = 288, MOI_TRANG = 15;

const TRANG = chiaTrang(
  [...NHOM_CHUNG, ...Object.keys(GOI)].map((nhom) => ({ten: nhom, muc: (Object.keys(DO) as TenDo[]).filter((d) => NHOM_DO[d] === nhom)})),
  MOI_TRANG,
);

export const SO_TRANG_DO = TRANG.length;

const viTri = (i: number) => ({x: 26 + (i % 5) * 376, y: 14 + Math.floor(i / 5) * 354});

// nhom: thẻ nhỏ ở góc ô cho biết món thuộc nhóm nào.
function OBang({i, ten, nhom, cot = 1, nen = MAU.troi, children}: {i: number; ten: string; nhom?: string; cot?: number; nen?: string; children: ReactNode}) {
  const {x, y} = viTri(i);
  const w = RONG + (cot - 1) * 376;
  return (
    <>
      <Hop x={x} y={y} w={w} h={CAO} mau={nen} r={14} />
      <svg x={x} y={y} width={w} height={CAO} viewBox={`${-w / 2} ${-CAO / 2} ${w} ${CAO}`}>{children}</svg>
      {nhom ? (
        <>
          <Hop x={x + 6} y={y + 6} w={nhom.length * 12 + 18} h={26} mau={MAU.kem} r={7} />
          <Chu chu={nhom} x={x + 15} y={y + 25} co={18} />
        </>
      ) : null}
      <Nhan x={x + w / 2} y={y + CAO + 38} co={27}>{ten}</Nhan>
    </>
  );
}

// Lệch thời gian để khung 0 thấy được độ rung.
const useGio = () => useCurrentFrame() / FPS + 0.1;

// trang đếm từ 1.
export const BangDo: React.FC<{trang: number}> = ({trang}) => {
  const t = useGio();
  return (
    <KhungBang>
      {TRANG[trang - 1]!.flatMap(({ten: nhom, muc}) => muc.map((ma) => ({nhom, ma}))).map(({nhom, ma}, i) => {
        const C = DO[ma];
        const {ten, s, mon, nen} = MAU_DO[ma]!;
        return <OBang key={ma} i={i} ten={ten} nhom={nhom} nen={nen}>{mon.map((m, k) => <C key={k} s={s} t={t} {...m} />)}</OBang>;
      })}
    </KhungBang>
  );
};

export const BangDoGhep = () => {
  const t = useGio();
  const cam = {y: 134, s: 0.48, t};
  const thu = {y: 134, s: 0.44, t};
  return (
    <KhungBang>
      <OBang i={0} ten="Áo choàng trên người">
        <AoChoang x={-80} {...cam} />
        <Nguoi vai="ban" ao="doNgu" x={-80} {...cam} />
        <AoChoang x={-80} {...cam} phan="truoc" />
        <AoChoang x={100} {...cam} bay={1} />
        <Nguoi vai="ban" ao="doNgu" x={100} {...cam} cuoi />
        <AoChoang x={100} {...cam} bay={1} phan="truoc" />
      </OBang>
      <OBang i={5} ten="Cầm thử: biển cấm, cốc cà phê, ly nước, gói và miếng khoai; so cỡ với chuông, ghế" cot={5}>
        <Nguoi vai="bac-si" x={-720} {...thu} tayP={{x: 158, y: 150}} doCam={<BienCam x={158} y={150} s={0.85} t={t} />} />
        <Nguoi vai="ban" ao="doNgu" x={-360} {...thu} tayP={{x: 66, y: 142}} doCam={<CocCaPhe x={66} y={142} t={t} />} />
        <Nguoi vai="ban" ao="doNgu" x={0} {...thu} tayP={{x: 104, y: 132}} doCam={<LyNuoc x={104} y={132} t={t} />} />
        <Nguoi vai="ban-than" x={360} {...thu} tayP={{x: 84, y: 92}} tayT={{x: -40, y: 226}} cuoi
          doCam={<><Khoai x={-40} y={300} s={0.8} t={t} /><Khoai kieu="mieng" x={84} y={92} can={0.6} t={t} /></>} />
        <Nguoi vai="ban" x={720} {...thu} />
        <DO.ghe x={860} {...thu} />
        <DO.chuong x={600} {...thu} />
      </OBang>
      {/* Khung con giữ tỉ lệ khung hình, chỉ cắt bớt hai bên cho vừa ô. */}
      {[0.43, 0.6].map((muc, k) => (
        <OBang key={muc} i={1 + k} ten={k ? 'Sóng ngập đầu' : 'Sóng dâng'}>
          <Nhom x={0} y={-CAO / 2} s={CAO / 1080}>
            <Nguoi vai="ban" ao="doNgu" x={0} y={1010} s={1.4} t={t} may="lo" />
            <SongDang x={-960} y={0} t={t} muc={muc} />
          </Nhom>
        </OBang>
      ))}
      <OBang i={10} ten="Ghép thử: tay nhấc người, đồng hồ cát trong đầu, bóng lạ sau cửa, líu lưỡi" cot={5}>
        <Nguoi vai="ban" ao="doNgu" x={-740} y={134} s={0.4} t={t} may="lo" />
        <BanTayLon x={-740} y={134 - 389 * 0.4} s={0.4} />
        <DauCat x={-330} y={140} s={0.36} mi={0.7}><DongHoCat {...CHO_CAT} day={0.7} t={t} /></DauCat>
        <CanhCua x={90} y={134} s={0.42} mo={0.8}><BongLa x={34} y={0} s={0.95} /></CanhCua>
        <Nguoi vai="ban" x={400} {...thu} may="lo" />
        <LuoiThatNut x={440} y={-20} s={0.3} t={t} />
        <DongHoBamGio x={790} y={14} s={0.6} gio={24} />
      </OBang>
    </KhungBang>
  );
};
