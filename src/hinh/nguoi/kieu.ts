// Kiểu dùng chung của các phần thân người, để riêng cho Tay, Mat và Nguoi khỏi nhập vòng.

export type DangTay = 'nam' | 'xoe' | 'chi';
export type Tay = {x: number; y: number; dang?: DangTay; khuyu?: [number, number]};   // tọa độ trong hệ người, gốc ở tâm đầu
export type May = 'thuong' | 'lo' | 'gian';
