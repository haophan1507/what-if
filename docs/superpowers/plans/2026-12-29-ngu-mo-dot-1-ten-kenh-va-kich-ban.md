# Ngủ Mơ đợt 1: tên kênh và kịch bản tập wi001 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tài liệu của kho gọi kênh là Ngủ Mơ và có luật câu mở; tập `wi001` có lời năm chương và bảng cảnh chương 1, sẵn cho người dùng duyệt.

**Architecture:** Đợt này chỉ đụng tài liệu và dữ liệu tập, không đụng bộ máy. Phần hình thật trong bộ máy (mục 5.3 của bản thiết kế) là kế hoạch đợt 2, viết sau khi người dùng duyệt kịch bản, vì cách A yêu cầu bộ máy chỉ làm đúng thứ kịch bản cần.

**Tech Stack:** Markdown, các lệnh Node sẵn có của kho (`new-episode`, `duyet`, `status`).

**Spec:** `docs/superpowers/specs/2026-12-29-ngu-mo-tap-ai-va-hinh-that-design.md`

## Global Constraints

- Mọi ràng buộc trong `CLAUDE.md`. Không đẩy. Mỗi commit kết bằng `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- Một trợ lý làm hết trong phiên; không gọi trợ lý con (luật của `references/quy-trinh-tap.md`).
- Tên thư mục kho, `name` trong `package.json`, tên kho GitHub, tiền tố mã `wi` không đổi.
- Lời kể: không chữ số, câu có con số về thế giới thật phải có nguồn trong `nguon.md` và `[n]` trong `nhap-chNN.md`.
- Bảng cảnh chỉ dùng tên trong `references/danh-muc.md`; thứ mới viết `+tên`, tối đa ba món mỗi chương.
- Tài liệu của luồng không nhắc tới tập AI.

## Review Focus

- Câu mở của chương 1 lệch khuôn của kênh: phải bắt đầu "Chào các bạn. Sẽ thế nào, nếu mai bạn thức dậy," và đoạn mở kết bằng "Bạn dụi mắt một cái, không biết mình có đang ngủ mơ không."
- Từ lóng hoặc từ mượn mà giọng máy đọc sai (AI, IT, Google, app): lời kể phải viết theo cách đọc được, hoặc ghi vào danh sách cần nghe thử khi chọn giọng.
- Con số lọt vào lời mà không có nguồn: ưu tiên kể không cần số.
- Chỗ cười nhằm vào người làm nghề thay vì tình huống.
- Nhịp đánh dấu hình thật trong bảng cảnh làm `npm run duyet` báo lỗi vì bộ máy chưa biết loại này: ghi nó thành ghi chú mà lệnh hiện tại chấp nhận.

---

### Task 1: Tên kênh và luật câu mở trong tài liệu

**Files:**
- Modify: `CLAUDE.md` (dòng 3: "kênh What If" thành "kênh Ngủ Mơ"; dòng 5: thêm đường dẫn bản thiết kế 2026-12-29)
- Modify: `README.md` (dòng 3)
- Modify: `.claude/skills/lam-tap/SKILL.md` (mô tả và tiêu đề: "kênh Ngủ Mơ")
- Modify: `references/quy-trinh-tap.md` (bước 1, mục 1: thêm luật câu mở)

- [ ] **Step 1:** Sửa bốn tệp. Luật câu mở ghi nguyên văn: câu đầu chương 1 của mọi tập là "Chào các bạn. Sẽ thế nào, nếu mai bạn thức dậy, …" (phần "…" là tiền đề của tập, một đến ba câu), đoạn mở kết bằng "Bạn dụi mắt một cái, không biết mình có đang ngủ mơ không."
- [ ] **Step 2:** Run: `npm test`. Expected: mọi test qua như trước (không test nào đọc tên kênh).
- [ ] **Step 3:** Commit: `Tài liệu: kênh tên Ngủ Mơ, thêm luật câu mở`.

### Task 2: Mở tập và viết lời năm chương

**Files:**
- Create (bằng lệnh): `episodes/wi001-ai-chua-tung-ton-tai/`, `src/tap/wi001/index.ts`
- Modify: `episodes/wi001-*/episode.json` (`chapters`: năm chương theo mục 5.2 của bản thiết kế)
- Create: `episodes/wi001-*/script/ch01.tts.txt` … `ch05.tts.txt`, `nhap-ch01.md` … `nhap-ch05.md`
- Modify: `episodes/wi001-*/nguon.md`

- [ ] **Step 1:** Run: `node scripts/new-episode.mjs wi001 ai-chua-tung-ton-tai "Nếu mai thức dậy, AI chưa từng tồn tại"`. Đọc `bang-canh.md` và `nhap-ch01.md` vừa sinh để biết định dạng.
- [ ] **Step 2:** Viết lời năm chương, mỗi chương khoảng 3 phút đọc (khoảng 550 đến 650 chữ), theo khung và luật giọng văn ở mục 5.2 của bản thiết kế. Chương 1 mở đúng khuôn câu của kênh.
- [ ] **Step 3:** Viết `nhap-chNN.md` cùng lời và `nguon.md` cho mọi câu có con số hoặc sự kiện thật (kể cả phim "Thượng đế cũng phải cười": năm, đạo diễn, ý đoạn mở đầu phải có nguồn hoặc kể không kèm chi tiết cần nguồn).
- [ ] **Step 4:** Run: `node scripts/soat-kich-ban.mjs wi001 --ghi`. Expected: bảng lớp máy không có dòng "còn chữ số"; mỗi câu bị nêu thiếu nguồn hoặc được thêm nguồn, hoặc là tình huống minh họa.

### Task 3: Bảng cảnh chương 1 và bản duyệt

**Files:**
- Modify: `episodes/wi001-*/bang-canh.md` (chỉ `## Chương 1`)

- [ ] **Step 1:** Đọc `references/danh-muc.md`. Viết bảng cảnh chương 1: mỗi dòng một nhịp 3 đến 5 giây; chỗ dùng hình thật ghi trong cột ghi chú bằng tiền tố `hình thật:` kèm mô tả thứ cần tìm và cách hiện (trong đồ vật nào, hay toàn khung). Hình thật khoảng 15 đến 20% số nhịp, phần lớn nằm trong đồ vật.
- [ ] **Step 2:** Run: `npm run duyet -- wi001`. Expected: không còn lỗi; `out/wi001/duyet.md` có lời, hình, các món `+tên` và ước tiền giọng.
- [ ] **Step 3:** Run: `node scripts/status.mjs wi001`. Expected: "Bước tiếp theo" là chờ người dùng duyệt kịch bản.
- [ ] **Step 4:** Commit: `wi001: lời năm chương và bảng cảnh chương 1`.
- [ ] **Step 5:** **Dừng.** Đưa người dùng `out/wi001/duyet.md` (chép vào chỗ họ mở được nếu `out/` nằm ngoài tầm), nói rõ ba điều đang duyệt: lời, hình (kể cả món vẽ mới và danh sách hình thật cần tìm), tiền giọng.
