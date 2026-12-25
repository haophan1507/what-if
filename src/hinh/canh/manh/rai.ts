// Rải điểm đều mà không thẳng hàng, tính từ chỉ số nên lần dựng nào cũng ra như nhau.
// Trả hai số trong [0, 1): dãy cộng dồn theo hai hệ số vô tỉ.
export const rai = (i: number): [number, number] => [(0.37 + i * 0.7548777) % 1, (0.21 + i * 0.5698403) % 1];

export const day = (n: number) => Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => i);
