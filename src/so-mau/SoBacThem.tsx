// Cảnh so mẫu 1, dựng lại nhánh ngang của bank() trong tham-khao/explainer-video/demo/index.html.
// Chỉ dùng nội bộ, không đăng.
import {BacThem} from '../hinh/canh/BacThem';
import {NhanGoc} from '../hinh/chu';
import {Phieu} from '../hinh/do/Phieu';
import {ramp, spring} from '../hinh/dong';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {MayQuay, NHAN_DA_VAO, theoDau} from './MayQuay';

const {sin, cos} = Math;
const CO_PHIEU = 0.83;

export const SoBacThem: React.FC<{t: number}> = ({t}) => {
  const mo = 1 - ramp(t, 0.15, 1.05);
  const dap = ramp(t, 2.12, 1.86);
  const nhac = spring(t - 0.38);   // ban giơ phiếu lên
  // Hàng sau phản ứng thành ba đợt chồng nhau, lan từ trái sang phải; một đợt có thể gồm nhiều người.
  const dotDau = spring(t - 1.55);    // co-giao giơ hai tay, ban nghiêng đầu
  const dotGiua = spring(t - 2.17);   // sep và dong-nghiep nhấc tay phải
  const dotCuoi = spring(t - 2.72);   // dong-nghiep và ong-lao giơ tay trái, nghiêng đầu
  const phieuY = 184 - 75 * nhac + 4 * sin(t * 4);
  return (
    <>
      <MayQuay phong={1 + 0.094 * mo + 0.037 * dap} x={-71 * mo + 27 * dap} y={12 * dap}>
        <BacThem />
        <Nguoi vai="dong-nghiep" {...theoDau(1376, 294, 1.35)} t={t} nhin={-1} goi={-23} nghieng={0.04}
          ngaDau={-0.09 * dotCuoi} may="lo"
          tayT={{x: -78, y: 179 - 91 * dotCuoi}} tayP={{x: -5, y: 124 - 15 * dotGiua}} />
        <Nguoi vai="sep" {...theoDau(1127, 299, 1.39)} t={t} nhin={-1} goi={-34} nghieng={0.055}
          may="gian" noi={t > 2.4 && t < 3.1}
          tayT={{x: -46, y: 206 + 21 * sin(t * 4)}} tayP={{x: -31, y: 157 - 31 * dotGiua}} />
        <Nguoi vai="ong-lao" {...theoDau(1657, 320, 1.36)} t={t} nhin={-1} goi={-19} nghieng={-0.024}
          ngaDau={-0.12 * dotCuoi}
          tayT={{x: -136, y: 175 - 122 * dotCuoi}} tayP={{x: -6, y: 174 - 23 * dotCuoi}} />
        <Nguoi vai="co-giao" {...theoDau(881, 351, 1.35)} t={t} nhin={-1} goi={-29} nghieng={0.025 - 0.072 * dotDau}
          ngaDau={0.08 * dotDau} may="lo" noi={t > 1.75 && t < 3.7} banTay={35}
          tayT={{x: -86, y: 179 - 94 * dotDau + 10 * sin(t * 5)}} tayP={{x: 4, y: 162 - 59 * dotDau + 7 * cos(5 * t)}} />
        {/* Khuỷu trái đặt tay để tay bắt qua ngực không lật khớp. */}
        <Nguoi vai="ban" {...theoDau(289, 320, 1.41)} t={t} goi={22} banTay={27}
          ngaDau={-0.046 * nhac + 0.075 * dotDau} noi={t < 1.94 || t > 3.35} cuoi={t < 1.65}
          tayT={{x: 38, y: phieuY + 40, khuyu: [-19, 178]}} tayP={{x: 85, y: phieuY + 39}}
          doCam={(
            <Phieu x={85 + 124 * CO_PHIEU} y={phieuY} s={CO_PHIEU} xoay={-0.078 + 0.18 * (1 - nhac)}
              dong1="4 đô" dong2="MỖI NĂM" />
          )} />
      </MayQuay>
      <NhanGoc nhan="GIÁ TRÁI PHIẾU" giaTri="100 đô" t={NHAN_DA_VAO} co="mau" />
    </>
  );
};
