# 📔 Tài Liệu Chi Tiết: Các Cơ Chế Nâng Cao (Advanced Mechanisms)

Tài liệu này giải thích sâu về các kỹ thuật chuyên sâu được áp dụng trong framework **SauceDemo Ultra-Hard**, mục đích sử dụng và cách xác minh tính hiệu quả của chúng.

---

## 1. Cơ Chế Self-Healing (Tự Phục Hồi Selector)

### 💡 Tại sao cần dùng?
Trong môi trường phát triển liên tục (CI/CD), giao diện web (DOM) thay đổi rất thường xuyên. Một thuộc tính CSS hoặc ID bị đổi có thể làm hàng loạt bài test bị lỗi (Broken tests), gây tốn thời gian bảo trì. 

### ⚙️ Cách thức hoạt động
Cơ chế này hoạt động dựa trên cấu trúc **Dự phòng (Fallback Strategy)**:
1.  **Giai đoạn 1**: Script thực hiện hành động với Selector chính (thường là cái dễ bị thay đổi nhất).
2.  **Giai đoạn 2**: Nếu lỗi `Timeout` xảy ra, hệ thống không dừng lại mà kích hoạt khối `catch`.
3.  **Giai đoạn 3**: Sử dụng các Selector "Bền vững" hơn như `getByRole` (dựa trên ngữ nghĩa HTML) hoặc `getByTestId` (được dành riêng cho test) để hoàn thành hành động.

### ✅ Làm sao để biết nó hiệu quả?
- **Kiểm tra Logs**: Trong terminal, bạn sẽ thấy dòng: *"Primary selector failed. Activating Self-Healing AI..."*.
- **Kết quả Test**: Bài test vẫn báo **PASSED** mặc dù selector ban đầu đã sai. Điều này chứng minh kịch bản test có khả năng "chịu đựng" thay đổi UI tốt.

---

## 2. API Interception & Network Mocking (Chặn và Giả Lập Mạng)

### 💡 Tại sao cần dùng?
- Để test các tình huống lỗi server (500, 404, 503) mà không cần can thiệp vào backend.
- Đảm bảo Frontend có thông báo lỗi thân thiện thay vì bị treo hoặc hiện lỗi lạ cho người dùng.

### ⚙️ Cách thức hoạt động
Sử dụng tính năng **Network Tooling** của Playwright:
```typescript
await page.route('**/checkout-complete.html', (route) => {
    route.fulfill({ status: 500, body: 'Internal Server Error' });
});
```
Mọi yêu cầu đến URL trên sẽ bị chặn ngay tại trình duyệt và nhận về mã lỗi 500 ngay lập tức.

### ✅ Làm sao để biết nó hiệu quả?
- **Quan sát trình duyệt**: Khi chạy ở chế độ `--headed`, bạn sẽ thấy trang Checkout không hiện lời cảm ơn mà hiện chữ "Internal Server Error" (hoặc thông báo lỗi tùy chỉnh).
- **Network Tab**: Nếu bật DevTools, bạn sẽ thấy request đó có status đỏ (500).

---

## 3. Visual AI Diagnosis (Chẩn đoán Hình ảnh Thông minh)

### 💡 Tại sao cần dùng?
Các lệnh khẳng định (Assertion) thông thường chỉ kiểm tra được chữ hoặc sự tồn tại của thẻ. Visual Testing kiểm tra được **"cảm giác"** của trang web (vị trí, màu sắc, kích thước).

### ⚙️ Cách thức hoạt động
1.  **So sánh Pixel**: Sử dụng thuật toán so sánh ảnh chụp màn hình hiện tại với ảnh chuẩn (Baseline).
2.  **Chẩn đoán (Diagnosis)**: Nếu ảnh khác nhau, script không chỉ báo lỗi mà còn thực hiện **"Scan"** lại các thuộc tính của thẻ `<img>` hoặc `layout` để chỉ ra điểm sai cụ thể (ví dụ: ảnh bị trỏ về link sl-404.jpg).

### ✅ Làm sao để biết nó hiệu quả?
- **Console Output**: Framework sẽ in ra lý do tại sao ảnh bị lệch: *"AI Diagnosis: Image source possibly broken: /static/media/sl-404..."*.
- **Report**: File Bug Report được tạo ra sẽ có phần mô tả về sự khác biệt hình ảnh.

---

## 4. Autonomous Bug Reporting (Tự Động Báo Lỗi)

### 💡 Tại sao cần dùng?
Giảm bớt gánh nặng viết báo cáo thủ công. Đảm bảo mọi lỗi đều được ghi lại với đầy đủ bằng chứng kỹ thuật (Logs, Trace, Diagnosis).

### ⚙️ Cách thức hoạt động
Tích hợp vào các **Test Hooks** của Playwright. Khi biến `testInfo.status` là `failed`, script sẽ tự động gọi hàm `generateBugReport` để xuất file Markdown.

### ✅ Làm sao để biết nó hiệu quả?
- **Kiểm tra thư mục**: Sau khi test fail, một file như `BUG_REPORT_2026-02-11T...md` **phải** xuất hiện.
- **Nội dung file**: Phải có đầy đủ các mục: Severity (Mức độ), Steps (Các bước), và Suggested Fix (Gợi ý sửa lỗi).

---

## 🚀 Tóm tắt cách kiểm chứng nhanh nhất
1. Chạy test visual: `npx playwright test tests/visual_regression.spec.ts`.
2. Quan sát log terminal để thấy **AI Diagnosis**.
3. Kiểm tra file **BUG_REPORT** vừa được tạo ra ở thư mục gốc.
4. Chạy test resilient: `npx playwright test tests/resilient_flow.spec.ts`.
5. Quan sát log terminal để thấy **Self-Healing** hoạt động.
