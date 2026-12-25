// Bảng duyệt đạo cụ, ba trang; món có tham số hiện ở hai mức. Ô "Cầm thử" soát chỗ nắm và tỉ lệ với người.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {Hop, Nhom} from '../hinh/co-so';
import {BanTayLon, CHO_CAT, DauCat, LuoiThatNut} from '../hinh/do/do-co-the';
import {BienCam} from '../hinh/do/do-ky-hieu';
import {AoChoang, BongLa, CanhCua, SongDang} from '../hinh/do/do-minh-hoa';
import {CocCaPhe, Khoai, LyNuoc} from '../hinh/do/do-quan-nuoc';
import {DongHoBamGio, DongHoCat} from '../hinh/do/do-thoi-gian';
import {DO, type TenDo} from '../hinh/do/ds-do';
import {MAU} from '../hinh/mau';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';
import {KhungBang, Nhan} from './khung';

const RONG = 364, CAO = 288;
const TOI = '#2B3163';

// Mỗi món trong ô: tọa độ tính từ tâm ô, rồi tới tham số của món.
type Mon = {x: number; y: number} & Record<string, unknown>;
type O = {ten: string; do: TenDo; s: number; mon: Mon[]; nen?: string};

const TRANG: O[][] = [
  [
    {ten: 'Biển báo', do: 'bien-bao', s: 0.4, mon: [{x: -20, y: 78}, {x: 142, y: 78, bongNguoi: 1}]},
    {ten: 'Tờ lịch lật', do: 'to-lich', s: 0.6, mon: [{x: -90, y: 10, ngay: 4}, {x: 90, y: 10, ngay: 10.3}]},
    {ten: 'Biển cấm', do: 'bien-cam', s: 0.74, mon: [{x: 0, y: 100}]},
    {ten: 'Cuốn sổ có khóa', do: 'so-ky-luc', s: 0.43, mon: [{x: -14, y: 66, mo: 1}, {x: 114, y: 66, khoa: 1}]},
    {ten: 'Bản đồ thế giới', do: 'ban-do', s: 0.36, mon: [{x: -56, y: -68}, {x: 56, y: 68, ghim: 1, kinh: 106, vi: 16, chu: 'VIỆT NAM'}]},
    {ten: 'Núi lửa phun bọt', do: 'nui-lua', s: 0.56, mon: [{x: -90, y: 104, phun: 0.3}, {x: 90, y: 104, phun: 1}]},
    {ten: 'Gối', do: 'goi', s: 0.52, mon: [{x: -88, y: -32, gach: 1}, {x: 88, y: -30, mat: 'buon', nhin: -1}, {x: 0, y: 128, mat: 'doNo'}]},
    {ten: 'Đèn rọi', do: 'den-roi', s: 0.3, nen: TOI, mon: [{x: -90, y: 116, mo: 0.4}, {x: 90, y: 116, mo: 1}]},
    {ten: 'Đồng hồ báo thức', do: 'dong-ho-bao-thuc', s: 0.62, mon: [{x: -84, y: 84, gio: 7, rung: 1}, {x: 80, y: 84, gio: 9, tayChan: true}]},
    {ten: 'Đồng hồ treo', do: 'dong-ho-treo', s: 0.62, mon: [{x: -90, y: 0, gio: 0}, {x: 90, y: 0, gio: 3.5}]},
    {ten: 'Đồng hồ cát', do: 'dong-ho-cat', s: 0.76, mon: [{x: -86, y: 114, day: 0.2}, {x: 86, y: 114, day: 0.85}]},
    {ten: 'Cốc cà phê', do: 'coc-ca-phe', s: 0.9, mon: [{x: -160, y: 50, hoi: 0.3}, {x: 24, y: 50, hoi: 1}]},
    {ten: 'Chuông, hạt cà phê bịt', do: 'chuong', s: 0.66, mon: [{x: -84, y: 90, rung: 1}, {x: 92, y: 90, rung: 1, bit: 1}]},
    {ten: 'Ly nước', do: 'ly-nuoc', s: 1.1, mon: [{x: -70, y: 6, muc: 0.3}, {x: 70, y: 6, muc: 0.9}]},
    {ten: 'Kim đo', do: 'kim-do', s: 0.53, mon: [{x: -89, y: 0}, {x: 89, y: 0, muc: 0.8, giaTri: '80%', nhan1: 'MỨC', nhan2: 'ĐÃ ĐẦY'}]},
  ],
  [
    {ten: 'Bộ não', do: 'nao', s: 0.5, mon: [{x: -92, y: -64, bat: 0}, {x: 92, y: -64, camXuc: 1}, {x: -14, y: 74, daoDien: true}]},
    {ten: 'Công tắc', do: 'cong-tac', s: 0.95, mon: [{x: -88, y: 0, bat: 0}, {x: 88, y: 0, bat: 1}]},
    {ten: 'Xe hơi, thước dây', do: 'xe-hoi', s: 0.3, mon: [{x: 0, y: -28}, {x: 72, y: 104, thuoc: 420, chu: '50 M'}]},
    {ten: 'Biểu đồ', do: 'bieu-do', s: 0.28, mon: [{x: 0, y: -8}, {x: 0, y: 134, muc: 1, nhan: 'NHIỆT ĐỘ', chu: 'ĐỈNH', diem: [[0, 0.2], [0.4, 0.9], [0.7, 0.3], [1, 0.6]]}]},
    {ten: 'Khoai tây', do: 'khoai', s: 0.8, mon: [{x: -78, y: 112}, {x: 82, y: -20, kieu: 'mieng'}, {x: 82, y: 104, kieu: 'mieng', can: 1}]},
    {ten: 'Tivi cũ', do: 'tivi', s: 0.47, mon: [{x: -90, y: 90, bat: 1, nhieu: 0.8}, {x: 90, y: 90, bat: 0}]},
    {ten: 'Ghế', do: 'ghe', s: 0.5, mon: [{x: -112, y: 118, buoc: 0.4}, {x: -14, y: 118, huytSao: true}, {x: 112, y: 118, kieu: 'daoDien'}]},
    {ten: 'Chậu cây', do: 'chau-cay', s: 0.66, mon: [{x: -92, y: 112}, {x: 60, y: 112, lac: 1}]},
    {ten: 'Thanh tiến độ', do: 'thanh-tien-do', s: 0.38, mon: [{x: 0, y: -56}, {x: 0, y: 56, so: 4.5, tong: 7, nhan: 'ĐÃ ĐI', donVi: 'NGÀY'}]},
  ],
  [
    {ten: 'Bàn tay lớn', do: 'ban-tay-lon', s: 0.36, mon: [{x: -98, y: 96, mo: 0}, {x: 78, y: 96, mo: 1}]},
    {ten: 'Mặt trời mọc', do: 'mat-troi', s: 0.38, mon: [{x: -90, y: 90, cao: 0.5}, {x: 90, y: 90, cao: 1}]},
    {ten: 'Cánh cửa', do: 'canh-cua', s: 0.42, mon: [{x: -88, y: 132, mo: 0}, {x: 88, y: 132, mo: 0.7}]},
    {ten: 'Ảnh khó chịu', do: 'anh-kho-chiu', s: 0.46, mon: [{x: 0, y: -70, xoe: 1}, {x: 0, y: 74, xoe: 0}]},
    {ten: 'Bóng lạ', do: 'bong-la', s: 0.48, mon: [{x: 0, y: 134}]},
    {ten: 'Đầu cắt lớp', do: 'dau-cat', s: 0.28, mon: [{x: -84, y: 110, mi: 0}, {x: 92, y: 110, mi: 0.7}]},
    {ten: 'Đồng hồ bấm giờ', do: 'dong-ho-bam-gio', s: 0.52, mon: [{x: -90, y: 14, gio: 0, bam: 1}, {x: 90, y: 14, gio: 17}]},
    {ten: 'Lưỡi thắt nút', do: 'luoi-that-nut', s: 0.68, mon: [{x: -140, y: 128}]},
  ],
  // Trang 4: đồ của các gói địa điểm và ký hiệu thêm sau.
  [
    {ten: 'Bảng đen', do: 'bang-den', s: 0.34, mon: [{x: -40, y: -58}, {x: 40, y: 62, chu: 'BÀI HỌC'}]},
    {ten: 'Bàn học', do: 'ban-hoc', s: 0.8, mon: [{x: 0, y: 120}]},
    {ten: 'Ghế đá', do: 'ghe-da', s: 0.66, mon: [{x: 0, y: 110}]},
    {ten: 'Cây', do: 'cay', s: 0.38, mon: [{x: -90, y: 128}, {x: 90, y: 128, lac: 1}]},
    {ten: 'Mũi tên', do: 'mui-ten', s: 0.7, mon: [{x: -120, y: -70}, {x: -120, y: 20, ve: 0.5, mau: MAU.doTuoi}, {x: 60, y: 110, xoay: -0.9, dai: 160, mau: MAU.ngoc}]},
    {ten: 'Dấu hỏi', do: 'dau-hoi', s: 0.7, mon: [{x: -88, y: 20}, {x: 88, y: 20, nay: 0.5, mau: MAU.ngoc}]},
    {ten: 'Dấu tích, dấu chéo', do: 'dau-tich', s: 0.62, mon: [{x: -88, y: -62}, {x: 88, y: -62, kieu: 'cheo'}, {x: -88, y: 74, ve: 0.5}, {x: 88, y: 74, kieu: 'cheo', ve: 0.6}]},
    {ten: 'Máy tính', do: 'may-tinh', s: 0.52, mon: [{x: -90, y: 60}, {x: 90, y: 60, bat: 0}]},
    {ten: 'Tập hồ sơ', do: 'tap-ho-so', s: 0.52, mon: [{x: -90, y: 110}, {x: 90, y: 110, cao: 6}]},
    {ten: 'Ống nghe', do: 'ong-nghe', s: 0.74, mon: [{x: 0, y: 14}]},
    {ten: 'Lọ thuốc', do: 'lo-thuoc', s: 0.9, mon: [{x: -80, y: 100}, {x: 80, y: 100, chu: 'VITAMIN'}]},
    {ten: 'Đèn giao thông', do: 'den-giao-thong', s: 0.5, mon: [{x: -110, y: 128}, {x: 0, y: 128, den: 'vang'}, {x: 110, y: 128, den: 'xanh'}]},
  ],
];

const viTri = (i: number) => ({x: 26 + (i % 5) * 376, y: 14 + Math.floor(i / 5) * 354});

function OBang({i, ten, cot = 1, nen = MAU.troi, children}: {i: number; ten: string; cot?: number; nen?: string; children: ReactNode}) {
  const {x, y} = viTri(i);
  const w = RONG + (cot - 1) * 376;
  return (
    <>
      <Hop x={x} y={y} w={w} h={CAO} mau={nen} r={14} />
      <svg x={x} y={y} width={w} height={CAO} viewBox={`${-w / 2} ${-CAO / 2} ${w} ${CAO}`}>{children}</svg>
      <Nhan x={x + w / 2} y={y + CAO + 38} co={27}>{ten}</Nhan>
    </>
  );
}

export const BangDo: React.FC<{trang: 1 | 2 | 3 | 4}> = ({trang}) => {
  const t = useCurrentFrame() / FPS + 0.1;   // lệch để khung 0 thấy được độ rung
  const cam = {y: 134, s: 0.48, t};
  const thu = {y: 134, s: 0.44, t};
  return (
    <KhungBang>
      {TRANG[trang - 1]!.map(({ten, do: ma, s, mon, nen}, i) => {
        const C = DO[ma];
        return <OBang key={ma} i={i} ten={ten} nen={nen}>{mon.map((m, k) => <C key={k} s={s} t={t} {...m} />)}</OBang>;
      })}
      {trang === 2 ? (
        <>
          <OBang i={9} ten="Áo choàng">
            <AoChoang x={-80} {...cam} />
            <Nguoi vai="ban" ao="doNgu" x={-80} {...cam} />
            <AoChoang x={-80} {...cam} phan="truoc" />
            <AoChoang x={100} {...cam} bay={1} />
            <Nguoi vai="ban" ao="doNgu" x={100} {...cam} cuoi />
            <AoChoang x={100} {...cam} bay={1} phan="truoc" />
          </OBang>
          <OBang i={10} ten="Cầm thử: biển cấm, cốc cà phê, ly nước, gói và miếng khoai; so cỡ với chuông, ghế" cot={5}>
            <Nguoi vai="bac-si" x={-720} {...thu} tayP={{x: 158, y: 150}} doCam={<BienCam x={158} y={150} s={0.85} t={t} />} />
            <Nguoi vai="ban" ao="doNgu" x={-360} {...thu} tayP={{x: 66, y: 142}} doCam={<CocCaPhe x={66} y={142} t={t} />} />
            <Nguoi vai="ban" ao="doNgu" x={0} {...thu} tayP={{x: 104, y: 132}} doCam={<LyNuoc x={104} y={132} t={t} />} />
            <Nguoi vai="ban-than" x={360} {...thu} tayP={{x: 84, y: 92}} tayT={{x: -40, y: 226}} cuoi
              doCam={<><Khoai x={-40} y={300} s={0.8} t={t} /><Khoai kieu="mieng" x={84} y={92} can={0.6} t={t} /></>} />
            <Nguoi vai="ban" x={720} {...thu} />
            <DO.ghe x={860} {...thu} />
            <DO.chuong x={600} {...thu} />
          </OBang>
        </>
      ) : null}
      {trang === 3 ? (
        <>
          {/* Khung con giữ tỉ lệ khung hình, chỉ cắt bớt hai bên cho vừa ô. */}
          {[0.43, 0.6].map((muc, k) => (
            <OBang key={muc} i={8 + k} ten={k ? 'Sóng ngập đầu' : 'Sóng dâng'}>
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
        </>
      ) : null}
    </KhungBang>
  );
};
