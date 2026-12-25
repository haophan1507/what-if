// Bảng duyệt bối cảnh, đọc từ dia-diem.ts: mỗi gói một trang, mỗi địa điểm một hàng (bố cục thường rồi rộng, mỗi bố cục
// ba giờ), mỗi ô có một người đứng để thấy tỉ lệ. Trang cuối là bậc thềm, chỉ xem nội bộ.
import {useCurrentFrame} from 'remotion';
import {Hop} from '../hinh/co-so';
import {BacThem} from '../hinh/canh/BacThem';
import {DIA_DIEM, type DiaDiem} from '../hinh/canh/dia-diem.ts';
import {BOI_CANH, type TenCanh} from '../hinh/canh/ds-canh';
import {CAC_GIO, type BoCuc, type Gio} from '../hinh/canh/gio.ts';
import {GOI} from '../hinh/goi.ts';
import {BONG} from '../hinh/mau';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {FPS, YOUTUBE} from '../types';
import {chiaTrang} from './chia-trang.ts';
import {choCua} from './cho-dung';
import {KhungBang, Nhan} from './khung';
import {TEN_CANH, TEN_GOI} from './ten-hien-thi.ts';

const CAC_BO_CUC: readonly BoCuc[] = ['thuong', 'rong'];
const TEN_BO_CUC: Record<BoCuc, string> = {thuong: 'Bố cục thường', rong: 'Bố cục rộng'};
const TEN_GIO: Record<Gio, string> = {ngay: 'Ngày', 'hoang-hon': 'Hoàng hôn', dem: 'Đêm'};

const RONG = 300, CAO = (RONG * YOUTUBE.height) / YOUTUBE.width;
const KHE = 16, LE = (YOUTUBE.width - 6 * RONG - 5 * KHE) / 2;
const MOI_TRANG = 4; // số hàng địa điểm vừa một trang
const cotX = (k: number) => LE + k * (RONG + KHE);

// Gói (kể cả 'chung') không có địa điểm nào thì không có trang; gói nhiều hơn MOI_TRANG nơi thì sang trang tiếp.
const CAC_GOI: readonly DiaDiem['goi'][] = [...(Object.keys(GOI) as (keyof typeof GOI)[]), 'chung'];
const TRANG = CAC_GOI.flatMap((goi) => chiaTrang(
  [{ten: goi, muc: (Object.keys(DIA_DIEM) as TenCanh[]).filter((ten) => DIA_DIEM[ten].goi === goi)}],
  MOI_TRANG,
)).map((trang) => trang[0]!);

export const SO_TRANG_CANH = TRANG.length + 1; // thêm trang bậc thềm

function OCanh({x, y, ten, gio, boCuc, t}: {x: number; y: number; ten: TenCanh; gio: Gio; boCuc: BoCuc; t: number}) {
  const Canh = BOI_CANH[ten];
  const {sau, truoc, nguoi} = choCua(ten, boCuc);
  return (
    <>
      {/* Viền mảnh: nền của 'tron' trùng màu giấy, không có viền thì trông như ô trống. */}
      <Hop x={x - 3} y={y - 3} w={RONG + 6} h={CAO + 6} mau={BONG} r={4} />
      {/* svg lồng nhau tự cắt phần vẽ dư ở mép ô. */}
      <svg x={x} y={y} width={RONG} height={CAO} viewBox={`0 0 ${YOUTUBE.width} ${YOUTUBE.height}`}>
        <Canh t={t} gio={gio} boCuc={boCuc} />
        {sau?.(gio)}
        <Nguoi vai="ban" t={t} {...nguoi} />
        {truoc?.(gio)}
      </svg>
    </>
  );
}

// trang đếm từ 1.
export const BangCanh: React.FC<{trang: number}> = ({trang}) => {
  const t = useCurrentFrame() / FPS;
  const nhom = TRANG[trang - 1];
  if (!nhom) {
    const w = 1600, h = (w * YOUTUBE.height) / YOUTUBE.width;
    return (
      <KhungBang>
        <svg x={(YOUTUBE.width - w) / 2} y={40} width={w} height={h} viewBox={`0 0 ${YOUTUBE.width} ${YOUTUBE.height}`}>
          <BacThem />
          <Nguoi vai="ban" t={t} x={620} y={1010} s={1.4} />
        </svg>
        <Nhan x={YOUTUBE.width / 2} y={40 + h + 70} co={44}>Bậc thềm (nội bộ, không đăng)</Nhan>
      </KhungBang>
    );
  }
  return (
    <KhungBang>
      <Nhan x={YOUTUBE.width / 2} y={56} co={40}>{nhom.ten === 'chung' ? TEN_GOI.chung : `Gói ${TEN_GOI[nhom.ten as keyof typeof TEN_GOI]}`}</Nhan>
      {CAC_BO_CUC.map((boCuc, b) => (
        <g key={boCuc}>
          <Nhan x={cotX(b * 3) + (3 * RONG + 2 * KHE) / 2} y={108} co={30}>{TEN_BO_CUC[boCuc]}</Nhan>
          {CAC_GIO.map((gio, k) => <Nhan key={gio} x={cotX(b * 3 + k) + RONG / 2} y={150} co={26}>{TEN_GIO[gio]}</Nhan>)}
        </g>
      ))}
      {nhom.muc.map((ten, i) => {
        const noi: DiaDiem = DIA_DIEM[ten];
        const y = 170 + i * 222;
        return (
          <g key={ten}>
            <Nhan x={YOUTUBE.width / 2} y={y + 32} co={30}>{TEN_CANH[ten]}</Nhan>
            {CAC_BO_CUC.flatMap((boCuc, b) => CAC_GIO.map((gio, k) => {
              const x = cotX(b * 3 + k);
              if (noi.boCuc.includes(boCuc) && noi.gio.includes(gio)) {
                return <OCanh key={`${boCuc}-${gio}`} x={x} y={y + 46} ten={ten} gio={gio} boCuc={boCuc} t={t} />;
              }
              return (
                <g key={`${boCuc}-${gio}`}>
                  <Hop x={x} y={y + 46} w={RONG} h={CAO} mau={BONG} r={8} />
                  <Nhan x={x + RONG / 2} y={y + 46 + CAO / 2 + 8} co={24}>không có</Nhan>
                </g>
              );
            }))}
          </g>
        );
      })}
    </KhungBang>
  );
};
