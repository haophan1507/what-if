// Đồ trong nhà: gối, công tắc, áo choàng khăn trải giường, tivi cũ, ghế, chậu cây.
import {Fragment, useId} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: giữa mép dưới. Rộng 260, cao 172; kiểu 'doNo' đội mũ nên cao 244.
// mat: 'khong' là gối thường; 'buon' rơm rớm; 'doNo' là gối đội mũ, vẻ nghiêm. nhin: hướng mắt. gach: 0 đến 1, dấu gạch chéo đỏ.
export const Goi: React.FC<DoProps & {mat?: 'khong' | 'buon' | 'doNo'; nhin?: -1 | 1; gach?: number}> = ({
  x, y, s, xoay, t = 0, mat = 'khong', nhin = 1, gach = 0,
}) => {
  const net1 = clamp(gach * 2), net2 = clamp(gach * 2 - 1);
  const giot = (t * 0.7) % 1;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={-2} rx={120} ry={9} mau={BONG} />
      <Duong d="M-126 -164Q-70 -178 0 -168Q70 -178 126 -164Q136 -160 130 -146Q116 -86 130 -26Q136 -8 124 -5Q60 4 0 -3Q-60 4 -124 -5Q-136 -8 -130 -26Q-116 -86 -130 -146Q-136 -160 -126 -164Z" mau="#F1F5FC" />
      {[-92, 66].map((dx) => <Duong key={dx} d={`M${dx} -171h26Q${dx + (dx < 0 ? 34 : 18)} -86 ${dx + 26} -1h-26Q${dx + (dx < 0 ? 8 : -8)} -86 ${dx} -171Z`} mau="#9DB8E0" />)}
      <Duong d="M-130 -26Q-136 -8 -124 -5Q-60 4 0 -3Q60 4 124 -5Q136 -8 130 -26Q124 -50 122 -70Q112 -34 60 -30Q0 -24 -60 -28Q-110 -30 -130 -26Z" mau={BONG} />
      {mat !== 'khong' ? (
        <>
          {[-28, 28].map((mx) => {
            const trong = mx < 0 ? 1 : -1;   // hướng về giữa mặt
            const cheo = mat === 'buon' ? -7 : 8;
            return (
              <Fragment key={mx}>
                <Oval x={mx} y={-98} rx={16} ry={19} mau={MAU.trang} />
                <Oval x={mx + 5 * nhin} y={-94} rx={9} ry={11} mau={MAU.muc} />
                <Oval x={mx + 5 * nhin + 3} y={-99} rx={3} ry={3} mau={MAU.trang} />
                {mat === 'buon' ? <Duong d={`M${mx - 15} -84Q${mx} -74 ${mx + 15} -84Q${mx + 10} -78 ${mx} -78Q${mx - 10} -78 ${mx - 15} -84Z`} mau="#5DB3DB" /> : null}
                <Net x1={mx - 15 * trong} y1={-126 - cheo} x2={mx + 13 * trong} y2={-126 + cheo} mau="#3B4A78" day={7} />
              </Fragment>
            );
          })}
          {mat === 'buon' ? (
            <>
              <Duong d="M-13 -50Q0 -62 13 -50" mau="#6B302B" day={5} />
              <Nhom x={34} y={-76 + 34 * giot} s={1 - 0.3 * giot}><Duong d="M0 -10Q12 6 0 12Q-12 6 0 -10Z" mau="#5DB3DB" /></Nhom>
            </>
          ) : (
            <>
              <Duong d="M-15 -54H15" mau="#6B302B" day={6} />
              <Duong d="M-9 -42H9L5 -31L14 -9L0 2L-14 -9L-5 -31Z" mau="#CA3042" />
              <Duong d="M-104 -158Q0 -138 104 -158Q112 -172 96 -176H-96Q-112 -172 -104 -158Z" mau={MAU.thanToi} />
              <Duong d="M-62 -168Q-60 -236 -34 -240Q0 -226 34 -240Q60 -236 62 -168Q0 -156 -62 -168Z" mau={MAU.thanToi} />
              <Duong d="M-62 -186Q0 -174 62 -186V-168Q0 -156 -62 -168Z" mau="#CA3042" />
              <Duong d="M-44 -194Q-42 -222 -32 -228" mau={SANG} day={8} />
            </>
          )}
        </>
      ) : null}
      {net1 > 0 ? <Net x1={-96} y1={-176} x2={-96 + 192 * net1} y2={-176 + 180 * net1} mau="#E3041CE8" day={30} /> : null}
      {net2 > 0 ? <Net x1={96} y1={-176} x2={96 - 192 * net2} y2={-176 + 180 * net2} mau="#E3041CE8" day={30} /> : null}
    </Nhom>
  );
};

// Gốc: tâm mặt công tắc. Rộng 150, cao 224. bat: 0 (tắt, cần gạt xuống) đến 1 (bật, cần gạt lên).
export const CongTac: React.FC<DoProps & {bat?: number}> = ({x, y, s, xoay, bat = 1}) => {
  const b = clamp(bat);
  const can = 33 - 66 * b;
  const sang = b > 0.5;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-71} y={-103} w={150} h={224} mau={BONG} r={20} />
      <Hop x={-75} y={-112} w={150} h={224} mau={MAU.trang} r={20} />
      <Hop x={-75} y={84} w={150} h={28} mau="#DDD8CC" r={14} />
      <Hop x={-75} y={76} w={150} h={22} mau={MAU.trang} />
      <Chu chu="BẬT" x={0} y={-87} co={25} net={900} mau={sang ? '#1F9E8E' : '#B9B2A6'} can="middle" giua />
      <Chu chu="TẮT" x={0} y={87} co={25} net={900} mau={sang ? '#B9B2A6' : MAU.do} can="middle" giua />
      <Hop x={-31} y={-59} w={62} h={118} mau={sang ? '#1F9E8E' : '#4D565C'} r={31} />
      <Hop x={-13} y={Math.min(0, can)} w={26} h={Math.abs(can)} mau="#B9C9C6" r={8} />
      <Oval x={0} y={can + 5} rx={29} ry={24} mau={BONG} />
      <Oval x={0} y={can} rx={29} ry={24} mau={MAU.kem} />
      <Oval x={-6} y={can - 7} rx={13} ry={7} mau={MAU.trang} />
    </Nhom>
  );
};

// Khăn trải giường khoác làm áo choàng. Gốc trùng gốc của Nguoi (giữa hai bàn chân): truyền cùng x, y, s.
// Vẽ hai lần: phan 'sau' trước Nguoi, phan 'truoc' (nút buộc ở cổ) sau Nguoi. bay: 0 (rủ thẳng) đến 1 (bay sang trái).
export const AoChoang: React.FC<DoProps & {phan?: 'sau' | 'truoc'; bay?: number}> = ({x, y, s, xoay, t = 0, phan = 'sau', bay = 0}) => {
  const b = clamp(bay);
  const gio = 14 * b * Math.sin(t * 6);
  const trai = -104 - 176 * b, day = -58 - 70 * b;
  const phai = 104 - 74 * b;
  // Mép dưới lượn ba nhịp giữa trai và phai.
  const mep = [0, 1, 2, 3].map((i) => [phai + ((trai - phai) * i) / 3, day + (i % 2 ? gio : -gio) - 46 * b * (i / 3)] as const);
  const lon = mep.slice(1).map(([mx, my], i) => {
    const [tx, ty] = mep[i]!;
    return `Q${(tx + mx) / 2} ${(ty + my) / 2 + 30} ${mx} ${my}`;
  }).join('');
  const veSau = `M-46 -404H46Q${92 - 30 * b} -300 ${phai} ${mep[0]![1]}${lon}Q${-96 - 70 * b} -290 -46 -404Z`;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {phan === 'sau' ? (
        <>
          <Duong d={veSau} mau={MAU.ngoc} />
          {[1, 2].map((i) => {
            const [mx, my] = mep[i]!;
            return <Duong key={i} d={`M${20 - 34 * i} -350Q${mx * 0.5 - 20} -230 ${mx} ${my - 8}`} mau={BONG} day={13} />;
          })}
          <Duong d={`M${mep[0]![0]} ${mep[0]![1]}${lon}`} mau={MAU.trang} day={18} />
        </>
      ) : (
        <>
          <Duong d="M-64 -392Q-36 -368 0 -362Q36 -368 64 -392" mau={MAU.ngoc} day={24} />
          <Duong d="M-4 -358L-32 -312L-8 -316L4 -350Z M4 -358L36 -318L12 -314L-4 -350Z" mau="#1F9E8E" />
          <Oval x={0} y={-360} rx={17} ry={15} mau={MAU.ngoc} />
          <Duong d="M-8 -364Q-2 -370 6 -367" mau={SANG} day={5} />
        </>
      )}
    </Nhom>
  );
};

// Gốc: giữa bốn chân, trên mặt sàn. Rộng 360, thân cao 306, cần ăng ten tới 392.
// bat: 0 (tắt) đến 1 (hình phủ kín màn), ở giữa là vệt sáng co lại. nhieu: 0 đến 1, độ đậm của sọc nhiễu.
export const Tivi: React.FC<DoProps & {bat?: number; nhieu?: number}> = ({x, y, s, xoay, t = 0, bat = 1, nhieu = 0}) => {
  const id = useId();
  const b = clamp(bat);
  const troi = (t * 60) % 32;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={id}><rect x={-148} y={-268} width={216} height={176} rx={30} /></clipPath>
      <Oval x={0} y={0} rx={160} ry={10} mau={BONG} />
      {[-1, 1].map((ben) => <Net key={ben} x1={ben * 116} y1={-60} x2={ben * 138} y2={-6} mau="#674536" day={16} />)}
      <Net x1={-6} y1={-300} x2={-70} y2={-384} mau={MAU.thep} day={8} />
      <Net x1={6} y1={-300} x2={82} y2={-376} mau={MAU.thep} day={8} />
      <Oval x={-70} y={-384} rx={9} ry={9} mau={MAU.doTuoi} />
      <Oval x={82} y={-376} rx={9} ry={9} mau={MAU.doTuoi} />
      <Duong d="M-38 -300Q-34 -324 0 -324Q34 -324 38 -300Z" mau={MAU.thep} />
      <Hop x={-180} y={-304} w={360} h={254} mau={MAU.go} r={28} />
      <Duong d="M-180 -92V-78Q-180 -50 -152 -50H152Q180 -50 180 -78V-92Q180 -66 152 -66H-152Q-180 -66 -180 -92Z" mau={BONG} />
      <Hop x={-162} y={-282} w={244} h={204} mau="#EDE5D1" r={36} />
      <Hop x={-148} y={-268} w={216} h={176} mau={MAU.thanToi} r={30} />
      <g clipPath={`url(#${id})`}>
        {b > 0 ? (
          <g transform={`translate(-40 -180) scale(1 ${Math.max(0.03, b)}) translate(40 180)`}>
            <Hop x={-148} y={-268} w={216} h={176} mau="#8FD0EA" />
            <Oval x={26} y={-228} rx={20} ry={20} mau={MAU.vang} />
            <Oval x={-96} y={-90} rx={92} ry={62} mau="#68AB49" />
            <Oval x={36} y={-84} rx={84} ry={46} mau="#519748" />
            {nhieu > 0 ? (
              <g opacity={clamp(nhieu)}>
                <Hop x={-148} y={-268} w={216} h={176} mau="#C9CDD6" />
                {Array.from({length: 7}, (_, i) => <Hop key={i} x={-148} y={-300 + i * 32 + troi} w={216} h={i % 2 ? 9 : 15} mau="#7C8494" />)}
                {Array.from({length: 24}, (_, i) => (
                  <Hop key={i} x={-146 + ((i * 67 + Math.floor(t * 12) * 41) % 200)} y={-264 + ((i * 43) % 166)} w={18} h={8} mau={i % 2 ? MAU.trang : '#4D5666'} />
                ))}
              </g>
            ) : null}
          </g>
        ) : null}
        <Duong d="M-20 -270H40L-60 -88H-120Z" mau={SANG} />
      </g>
      {[-246, -194].map((ny, i) => (
        <Nhom key={ny} x={131} y={ny} xoay={i ? 0.9 : -0.5}>
          <Oval x={0} y={0} rx={21} ry={21} mau="#674536" />
          <Oval x={0} y={0} rx={15} ry={15} mau={MAU.vang} />
          <Hop x={-3} y={-15} w={6} h={17} mau="#674536" r={2} />
        </Nhom>
      ))}
      {[0, 1, 2, 3].map((i) => <Hop key={i} x={106} y={-154 + i * 16} w={50} h={7} mau="#674536" r={3} />)}
    </Nhom>
  );
};

// Gốc: giữa các chân, trên mặt sàn. Kiểu 'go': rộng 176, cao 350, mặt ghế ở y = -160.
// Kiểu 'daoDien': rộng 250, cao 494, mặt ghế ở y = -170; lưng ghế cao để chữ lộ trên đầu bộ não.
// buoc: 0 đến 1, ghế nhấc chân nhích sang trái 60 đơn vị. huytSao: hiện mặt huýt sáo (chỉ kiểu 'go').
export const Ghe: React.FC<DoProps & {kieu?: 'go' | 'daoDien'; buoc?: number; huytSao?: boolean; chu?: string}> = ({
  x, y, s, xoay, t = 0, kieu = 'go', buoc = 0, huytSao = false, chu = 'ĐẠO DIỄN',
}) => {
  const b = clamp(buoc);
  const nhac = Math.sin(Math.PI * b);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Nhom x={-60 * b} y={0}>
        <Oval x={0} y={0} rx={kieu === 'go' ? 100 : 122} ry={9} mau={BONG} />
        {kieu === 'go' ? (
          <g transform={`rotate(${9 * nhac} 78 0)`}>
            {[-54, 54].map((cx) => <Hop key={cx} x={cx - 8} y={-150} w={16} h={128} mau="#7D5036" r={4} />)}
            {[-1, 1].map((ben) => <Hop key={ben} x={ben * 72 - 10} y={-344} w={20} h={200} mau={MAU.go} r={8} />)}
            <Hop x={-66} y={-332} w={132} h={78} mau="#BF8862" r={12} />
            <Hop x={-66} y={-272} w={132} h={18} mau={BONG} r={9} />
            <Hop x={-66} y={-226} w={132} h={26} mau="#BF8862" r={6} />
            {[-1, 1].map((ben) => <Hop key={ben} x={ben * 76 - 10} y={-150} w={20} h={150} mau={MAU.go} r={5} />)}
            <Duong d="M-78 -178H78L92 -148H-92Z" mau="#D9A06F" />
            <Hop x={-92} y={-150} w={184} h={22} mau={MAU.go} r={5} />
            <Hop x={-86} y={-128} w={172} h={9} mau={BONG} />
            {huytSao ? (
              <>
                {[-26, 26].map((mx) => (
                  <Fragment key={mx}>
                    <Oval x={mx} y={-302} rx={13} ry={14} mau={MAU.trang} />
                    <Oval x={mx + 6} y={-306} rx={6} ry={7} mau={MAU.muc} />
                  </Fragment>
                ))}
                <Oval x={14} y={-272} rx={7} ry={8} mau="#541F32" />
                {[0, 1].map((i) => {
                  const k = (t * 0.6 + i * 0.5 + 0.3) % 1;
                  return (
                    <Nhom key={i} x={96 + 44 * k} y={-296 - 66 * k} s={1.15} xoay={0.2 * Math.sin(t * 5 + i)}>
                      <Oval x={-7} y={8} rx={9} ry={7} mau={MAU.muc} />
                      <Duong d="M0 7V-20Q14 -16 14 -4" mau={MAU.muc} day={5} />
                    </Nhom>
                  );
                })}
              </>
            ) : null}
          </g>
        ) : (
          <>
            <Net x1={-92} y1={-8} x2={92} y2={-160} mau="#8A5A3C" day={17} />
            <Net x1={92} y1={-8} x2={-92} y2={-160} mau={MAU.go} day={17} />
            {[-1, 1].map((ben) => <Hop key={ben} x={ben * 104 - 9} y={-494} w={18} h={330} mau={MAU.go} r={6} />)}
            <Hop x={-112} y={-484} w={224} h={76} mau="#1F9E8E" r={8} />
            <Hop x={-112} y={-424} w={224} h={16} mau={BONG} r={8} />
            <Chu chu={chu} x={0} y={-448} co={36} net={900} mau={MAU.trang} can="middle" rongToiDa={196} giua />
            <Hop x={-104} y={-178} w={208} h={26} mau="#1F9E8E" r={8} />
            {[-1, 1].map((ben) => <Hop key={ben} x={ben * 108 - 20} y={-226} w={40} h={14} mau="#BF8862" r={6} />)}
            {[-1, 1].map((ben) => <Hop key={ben} x={ben * 92 - 22} y={-14} w={44} h={14} mau="#8A5A3C" r={6} />)}
          </>
        )}
      </Nhom>
    </Nhom>
  );
};

// Gốc: giữa đáy chậu, trên mặt sàn. Rộng khoảng 250, cao 330. lac: -1 đến 1, lá ngả sang trái hoặc phải, chậu nghiêng nhẹ theo.
export const ChauCay: React.FC<DoProps & {lac?: number}> = ({x, y, s, xoay, lac: lacVao = 0}) => {
  const lac = clamp(lacVao, -1, 1);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={0} rx={66} ry={9} mau={BONG} />
      <Nhom x={0} y={0} xoay={0.05 * lac}>
        {([[-0.85, 0.72], [0.85, 0.72], [-0.42, 0.95], [0.42, 0.95], [0, 1.1]] as const).map(([goc, co], i) => (
          <Nhom key={goc} x={0} y={-104} xoay={goc + 0.3 * lac} s={co}>
            <Duong d={`M-8 0Q-52 -92 ${46 * lac} -204Q52 -92 8 0Z`} mau={i % 2 ? '#68AB49' : '#519748'} />
            <Duong d={`M0 -24Q0 -92 ${32 * lac} -152`} mau={SANG} day={6} />
          </Nhom>
        ))}
        <Duong d="M-58 -108H58L44 0H-44Z" mau="#D9764A" />
        <Duong d="M20 -108H58L44 0H14Z" mau={BONG} />
        <Hop x={-68} y={-124} w={136} h={28} mau="#E98B5C" r={6} />
        <Hop x={-58} y={-96} w={116} h={8} mau={BONG} />
      </Nhom>
    </Nhom>
  );
};

// Gốc: giữa đáy tủ, trên mặt sàn. Thân rộng 300, cao 620; cánh mở sang phải, tới x = 150 + 250 × mo.
// mo: 0 (đóng) đến 1 (mở hết, lộ ba ngăn kệ và ánh đèn trong tủ).
export const TuLanh: React.FC<DoProps & {mo?: number}> = ({x, y, s, xoay, mo = 0}) => {
  const m = clamp(mo);
  const canh = 300 - 50 * m; // bề ngang cánh khi nhìn chéo
  const ban = m > 0.02 ? 150 : -150; // cánh đóng thì nằm trên thân, mở thì bản lề ở mép phải
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={190 + 120 * m} ry={16} mau={BONG} />
      <Hop x={-150} y={-620} w={300} h={620} mau="#C9D6D4" r={22} />
      {m > 0.02 && (
        <>
          <Hop x={-132} y={-600} w={264} h={580} mau="#FFF6C9" r={12} />
          {[-440, -290, -140].map((ky) => <Hop key={ky} x={-132} y={ky} w={264} h={12} mau="#B9C9C6" />)}
          <Hop x={-104} y={-506} w={56} h={66} mau={MAU.ngoc} r={8} />
          <Oval x={50} y={-316} rx={36} ry={26} mau={MAU.do} />
          <Hop x={-96} y={-218} w={150} h={78} mau={MAU.vangDat} r={10} />
        </>
      )}
      <Hop x={ban} y={-620} w={m > 0.02 ? canh * m + 26 : 300} h={620} mau={MAU.trang} r={22} />
      <Hop x={ban} y={-226} w={m > 0.02 ? canh * m + 26 : 300} h={8} mau="#DDD8CC" />
      <Hop x={m > 0.02 ? ban + canh * m - 8 : -124} y={-420} w={16} h={130} mau={MAU.xanhReu} r={8} />
      <Hop x={m > 0.02 ? ban + 8 : 108} y={-610} w={14} h={600} mau={SANG} r={7} />
    </Nhom>
  );
};

// Gốc: tâm quả bóng. Dài 150, cao 92, nằm ngang; xoay để đổi hướng.
export const BongBauDuc: React.FC<DoProps> = ({x, y, s, xoay}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={0} rx={75} ry={46} mau={MAU.go} />
    <Oval x={-8} y={-14} rx={52} ry={18} mau={SANG} />
    <Hop x={-34} y={-4} w={68} h={8} mau={MAU.trang} r={4} />
    {[-24, -8, 8, 24].map((dx) => <Hop key={dx} x={dx - 3} y={-14} w={6} h={28} mau={MAU.trang} r={3} />)}
    <Hop x={-62} y={-30} w={8} h={60} mau={MAU.trang} r={4} />
    <Hop x={54} y={-30} w={8} h={60} mau={MAU.trang} r={4} />
  </Nhom>
);
