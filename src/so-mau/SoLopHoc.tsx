// Cảnh so mẫu 2, dựng lại nhánh ngang của lesson() trong tham-khao/explainer-video/demo/index.html.
// Chỉ dùng nội bộ, không đăng.
import {LopHoc} from '../hinh/canh/LopHoc';
import {Chu, NhanGoc} from '../hinh/chu';
import {Duong, Hop, Net, Nhom, Oval} from '../hinh/co-so';
import {Bang} from '../hinh/do/Bang';
import {Xu} from '../hinh/do/Xu';
import {ramp, spring} from '../hinh/dong';
import {MAU, SANG} from '../hinh/mau';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {DOAN, type TenVai} from '../hinh/nguoi/vai';
import {MayQuay, NHAN_DA_VAO, theoDau} from './MayQuay';

const DO_GACH = '#E3041C';

// Nội dung bảng báo giá, chuyển từ board() của mẫu: gạch chéo chồng xu cũ, đẩy sang trái, rồi hiện mũi tên và giá mới.
// Chữ "100 đô", "50 đô" dài hơn "$100", "$50" của mẫu nên cỡ chữ nhỏ hơn và gạch chân dài hơn.
// Chữ đặt theo đường chân chữ, chỉnh theo ảnh để tâm chữ hoa và chữ số trùng mẫu.
function BaoGia({t}: {t: number}) {
  const truot = ramp(t, 1.14, 0.57);
  const hien = spring(t - 1.93);
  const gach = ramp(t, 0.39, 0.29);
  const gachNguoc = ramp(t, 0.74, 0.29);
  const giam = ramp(t, 1.59, 0.37);
  const gachChan = ramp(t, 2.9, 0.47);
  return (
    <Nhom x={0} y={-6}>
      <Chu chu="GIÁ TRÁI PHIẾU" x={0} y={-206.5} co={52} mau="#242333" can="middle" rongToiDa={441} />
      <Nhom x={-166 * truot} y={0}>
        <Xu x={0} y={90} so={10} />
        {gach > 0 && <Net x1={-113} y1={-149} x2={-113 + 226 * gach} y2={-149 + 267 * gach} mau={`${DO_GACH}E8`} day={43} />}
        {gachNguoc > 0 && <Net x1={113} y1={-149} x2={113 - 226 * gachNguoc} y2={-149 + 267 * gachNguoc} mau={`${DO_GACH}E8`} day={43} />}
        <Chu chu="100 đô" x={0} y={221.7} co={72} mau={MAU.muc} can="middle" />
      </Nhom>
      {giam > 0 && (
        <Nhom x={-3} y={-22} s={giam}>
          <Duong d="M-40 -42L33 49" mau={DO_GACH} day={24} />
          <Duong d="M54 75L-19 54L52 7Z" mau={DO_GACH} />
        </Nhom>
      )}
      {hien > 0 && (
        <Nhom x={171} y={90} s={hien}>
          <Xu x={0} y={0} so={5} />
          <Chu chu="50 đô" x={0} y={132.4} co={74} mau="#137563" can="middle" />
          {gachChan > 0 && <Net x1={-108} y1={166} x2={-108 + 206 * gachChan} y2={166 - 3 * gachChan} mau="#199781" day={8} />}
        </Nhom>
      )}
    </Nhom>
  );
}

// Người ngồi nhìn từ sau lưng, chuyển từ student(). Nguoi chỉ có mặt trước nên không thay được.
// (x, y) là gốc đầu; thu là thứ tự trong hàng, gật đầu lần lượt.
function HocSinh({vai: ten, x, y, s, t, thu}: {vai: TenVai; x: number; y: number; s: number; t: number; thu: number}) {
  const {da, toc} = DOAN[ten];
  const ao = thu === 1 ? '#373442' : '#282936';
  const gat = ramp(t, 1.83 + thu * 0.17, 0.24) - ramp(t, 2.17 + thu * 0.17, 0.45);
  return (
    <Nhom x={x} y={y} s={s}>
      <Net x1={-9} y1={266} x2={-117} y2={266} mau={MAU.muc} day={34} />
      <Net x1={-117} y1={266} x2={-124} y2={412} mau={MAU.muc} day={32} />
      <Net x1={-124} y1={409} x2={-155} y2={415} mau={MAU.muc} day={23} />
      {[-38, 43].map((dx) => <Net key={dx} x1={dx} y1={284} x2={dx - 35} y2={432} mau="#30343C" day={13} />)}
      <Hop x={-66} y={68} w={123} h={196} mau={ao} r={27} />
      <Net x1={-53} y1={108} x2={-78} y2={195} mau={ao} day={26} />
      <Net x1={-78} y1={195} x2={-124} y2={249} mau={ao} day={26} />
      <Oval x={-125} y={248} rx={16} ry={14} mau={da} />
      <Nhom x={0} y={3 * gat} xoay={-0.1 - 0.14 * gat + 0.025 * Math.sin(3 * t + thu)}>
        <Hop x={-23} y={20} w={39} h={58} mau={da} r={8} />
        <Hop x={-60} y={-57} w={112} h={109} mau={da} r={36} />
        <Oval x={-60} y={11} rx={9} ry={10} mau={da} />
        <Duong d="M-54 -7Q-74 -27 -77 -69Q-49 -60 -14 -68Q51 -87 61 -32L57 17Q31 52 -19 31L-37 -12Z" mau={toc} />
        <Duong d="M-40 -47Q-16 -48 17 -55" mau={SANG} day={5} />
      </Nhom>
      <Hop x={-28} y={112} w={124} h={162} mau="#474853" r={20} />
      <Hop x={-138} y={262} w={231} h={24} mau="#373A47" r={10} />
      <Hop x={-126} y={263} w={210} h={7} mau="#5B5F6E" r={4} />
    </Nhom>
  );
}

// Xếp từ sau ra trước: người ngoài cùng bên phải vẽ trước.
const HANG_GHE: {vai: TenVai; x: number; thu: number}[] = [
  {vai: 'dong-nghiep', x: 1945, thu: 2},
  {vai: 'nguoi-la', x: 1715, thu: 1},
  {vai: 'ban', x: 1480, thu: 0},
];

export const SoLopHoc: React.FC<{t: number}> = ({t}) => {
  const day = ramp(t, 1.05, 1.45);
  const theo = ramp(t, 1.14, 0.57);
  const lui = ramp(t, 2.78, 1.77);
  const chi = spring(t - 0.29) - 0.59 * spring(t - 2.74) + 0.17 * spring(t - 3.76);
  const tayP = {x: 105 - 21 * theo, y: 157 - 57 * chi + Math.sin(5 * t) * 4, khuyu: [75, 191] as [number, number]};
  const queX = 229 - 91 * theo;
  const queY = 148 - 89 * chi;
  return (
    <>
      <MayQuay phong={1 + 0.056 * day - 0.027 * lui} x={27 * day - 22 * lui} y={-21 * day + 16 * lui}>
        <LopHoc />
        <Bang x={1072} y={469}><BaoGia t={t} /></Bang>
        <Nguoi vai="co-giao" {...theoDau(599, 291, 1.476)} t={t} banTay={21} noi={t < 4.46} cuoi
          ngaDau={-0.06 * chi + 0.12 * theo}
          tayT={{x: -7, y: 184 - 29 * day, khuyu: [-94, 163]}} tayP={tayP}
          doCam={(
            <>
              <Net x1={tayP.x} y1={tayP.y} x2={queX} y2={queY} mau="#39313D" day={6} />
              <Oval x={queX} y={queY} rx={8} ry={8} mau="#EF334F" />
            </>
          )} />
        {HANG_GHE.map(({vai, x, thu}) => (
          <HocSinh key={vai} vai={vai} x={x} y={468 - thu * 12} s={1.47} t={t} thu={thu} />
        ))}
      </MayQuay>
      <NhanGoc nhan="PHIẾU LÃI" giaTri="4 đô/năm" t={NHAN_DA_VAO} co="mau" />
    </>
  );
};
