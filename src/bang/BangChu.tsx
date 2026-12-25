// Bảng duyệt chữ: nhãn góc, thước đo, chữ có dấu chồng, thu cỡ chữ và phụ đề.
import {Chu, NhanGoc, PhuDe, ThuocDo} from '../hinh/chu';
import {Hop} from '../hinh/co-so';
import {MAU} from '../hinh/mau';
import {KhungBang} from './khung';

export function BangChu() {
  return (
    <KhungBang>
      {/* t cố định 2 giây: bảng đứng yên, nhãn đã trượt vào xong. */}
      <NhanGoc nhan="NGÀY THỨ BẢY" giaTri="168 giờ" t={2} co="mau" />
      <ThuocDo x={1404} y={76} ten="TỈNH TÁO" phanTram={35} />
      <Hop x={260} y={240} w={1400} h={520} mau={MAU.troi} r={24} />
      {['ĐỖ QUYÊN ƯỚT ĐẪM', 'NGHỈ NGƠI', 'KỶ LỤC THẾ GIỚI'].map((chu, i) => (
        <Chu key={chu} chu={chu} x={960} y={390 + i * 165} co={120} mau={MAU.trang} net={900} can="middle" bong />
      ))}
      {/* Vạch đánh dấu bề rộng 600 để đối chiếu dòng dài. */}
      <Hop x={660} y={790} w={600} h={72} mau="#2DC9B333" />
      <Chu chu="THỨC TRẮNG SUỐT BẢY NGÀY ĐÊM, CHUYỆN GÌ SẼ XẢY RA?" x={960} y={838} co={64} can="middle" rongToiDa={600} />
      <PhuDe chu="Đến ngày thứ bảy, đôi mắt chẳng còn giữ nổi một hình ảnh nào." />
    </KhungBang>
  );
}
