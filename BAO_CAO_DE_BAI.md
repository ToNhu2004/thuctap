# Báo cáo chi tiết theo đề bài (dựa trên dự án can-bo-ssr)

> Thư mục dự án: C:\thuctap\can-bo-ssr
> Thời điểm báo cáo: 28/01/2026

## 0. Tổng quan
Dự án được xây dựng với Next.js App Router, có các phần chính: SSR danh sách cán bộ, dynamic routing, API Routes, middleware bảo mật, server actions + upload, và cấu hình deploy/optimization (Docker + Next config). Báo cáo này đối chiếu yêu cầu đề bài với hiện trạng trong codebase và hướng dẫn chụp minh chứng.

---

## 1) Server Components & Data Fetching

### 1.1. Bài tập 1: Danh sách cán bộ (SSR)
**Yêu cầu**
- Tạo trang `/can-bo`.
- Fetch dữ liệu trực tiếp trong `page.tsx` (Server Component).
- Tuyệt đối không dùng `useState`, `useEffect`.
- Hiển thị dữ liệu thô ra bảng.

**Hiện trạng trong dự án**
- File: `app/can-bo/page.tsx` đang là **Client Component** (`"use client"`).
- Có dùng `useState`, `useEffect` để fetch dữ liệu và render UI (grid + table).
- Điều này **chưa đúng yêu cầu SSR** theo đề bài.

**Kết luận**
- **Chưa đạt yêu cầu SSR** (đang client fetch).

**Gợi ý sửa để đúng đề**
- Bỏ `"use client"` và chuyển sang `async function` để fetch dữ liệu trực tiếp trên server.
- Render bảng dữ liệu thô ngay trong Server Component.

**Cần chụp**
- Trang `/can-bo` hiển thị danh sách cán bộ dạng bảng.
- (Nếu chỉnh đúng SSR) có thể chụp thêm code `page.tsx` chứng minh không dùng hook client.

---

### 1.2. Bài tập 2: Dynamic Routing (/can-bo/[id])
**Yêu cầu**
- Tạo trang chi tiết `/can-bo/[id]`.
- Lấy `id` từ URL (params), query thông tin chi tiết và hiển thị.

**Hiện trạng trong dự án**
- File: `app/can-bo/[id]/page.tsx` đang là **Client Component** (`"use client"`).
- Dùng `useParams()` + `useEffect()` để fetch theo id.
- Đã có hiển thị thông tin chi tiết.

**Kết luận**
- **Đúng chức năng**, nhưng **không đúng SSR** (vẫn client fetch).

**Gợi ý sửa để đúng đề**
- Dùng Server Component: `export default async function Page({ params })`.
- Fetch dữ liệu trực tiếp bằng `params.id`.

**Cần chụp**
- Trang `/can-bo/[id]` hiển thị đầy đủ thông tin.

---

## 2) API Routes & Middleware

### 2.1. Bài tập 1: Internal API (Route Handlers)
**Yêu cầu**
- Tạo `route.ts` trong `app/api/can-bo`.
- Có đủ GET, POST, PUT, DELETE.

**Hiện trạng**
- File: `app/api/can-bo/route.ts` có đầy đủ 4 method.
- Proxy sang MockAPI.

**Kết luận**
- **Đạt yêu cầu**.

**Cần chụp**
- Chụp kết quả gọi API:
  - `GET /api/can-bo`
  - `POST /api/can-bo`
  - `PUT /api/can-bo`
  - `DELETE /api/can-bo`
- Có thể chụp bằng Postman hoặc terminal (curl).

---

### 2.2. Bài tập 2: Middleware “Firewall mềm”
**Yêu cầu**
1. Chặn IP lạ (chỉ cho phép localhost hoặc IP nội bộ) khi truy cập `/admin`.
2. Nếu request không có token → redirect về `/login`.

**Hiện trạng**
- File: `middleware.ts` có:
  - Whitelist IP: `127.0.0.1`, `::1`, `192.168.19.1`.
  - Check token từ header hoặc cookie `auth_token`.
  - Nếu thiếu token → redirect `/login`.
  - Nếu IP không hợp lệ → redirect `/ip-blocked`.
  - Có flow `/ip-check` để nhập IP hợp lệ.

**Kết luận**
- **Đạt yêu cầu**.

**Cần chụp**
1. Truy cập `/admin` **chưa login** → bị redirect `/login`.
2. Đăng nhập thành công → redirect `/ip-check`.
3. Nhập IP sai → redirect `/ip-blocked`.
4. Nhập IP đúng → vào `/admin` thành công.

---

## 3) Server Actions & Form

### 3.1. Bài tập 1: Form thêm mới cán bộ (Server Actions)
**Yêu cầu**
- Form nhập Tên, Ngày sinh, Chức vụ.
- Dùng Server Actions (`"use server"`).
- Validate bằng Zod trên Server.

**Hiện trạng**
- File action: `app/actions/canBo.action.ts` có `"use server"`, validate bằng Zod.
- Schema: `app/lib/schema.ts`.
- Form: `app/can-bo/new/page.tsx` gọi `themCanBo`.

**Kết luận**
- **Đạt yêu cầu**.

**Cần chụp**
1. Giao diện form `/can-bo/new`.
2. Chụp lỗi validate (ví dụ tên ngắn) để chứng minh Zod chạy server.
3. Sau submit thành công, chụp danh sách `/can-bo` có dữ liệu mới.

---

### 3.2. Bài tập 2: Upload hồ sơ/ảnh đại diện
**Yêu cầu**
- Upload PDF hoặc JPG.
- Giới hạn dung lượng (<2MB) trên server.
- Lưu file vào local hoặc cloud.

**Hiện trạng**
- `themCanBo` trong `app/actions/canBo.action.ts` kiểm tra size/type và lưu vào `public/uploads`.
- `uploadFile` trong `app/actions/upload.action.ts` cũng có validate size/type.
- Có UI upload riêng: `app/can-bo/[id]/upload/page.tsx`.

**Kết luận**
- **Đạt yêu cầu (lưu local)**.

**Cần chụp**
1. Trang upload `/can-bo/[id]/upload`.
2. Upload thành công (hiển thị message).
3. Trang chi tiết `/can-bo/[id]` hiển thị ảnh + link PDF.
4. (Tuỳ chọn) thư mục `public/uploads` có file đã lưu.

---

## 4) Deployment & Optimization

### 4.1. Bài tập 1: Dockerize ứng dụng
**Yêu cầu**
- Dockerfile multistage.
- Node-alpine.
- Tối ưu kích thước image.

**Hiện trạng**
- Dockerfile dùng `node:20-alpine`, multistage (builder + runner).
- Build theo output `standalone`, copy `.next/standalone`, `.next/static`, `public`.
- Tạo user non-root (`nextjs`) để chạy runtime.

**Kết luận**
- **Đạt yêu cầu**.

**Các bước thực hiện**
1. Mở terminal tại thư mục `c:\thuctap\can-bo-ssr`.
2. Build image:
   - `docker build -t can-bo-ssr .`
3. Kiểm tra size image:
   - `docker images`
4. (Tuỳ chọn) Chạy container để demo:
   - `docker run -p 3000:3000 can-bo-ssr`

**Cần chụp**
1. Màn hình terminal chạy lệnh build thành công (`docker build -t can-bo-ssr .`).
2. Kết quả `docker images` có image `can-bo-ssr` và size.
3. (Tuỳ chọn) Browser mở `http://localhost:3000` khi chạy container.

---

### 4.2. Bài tập 2: Next.js Config (Performance + Security)
**Yêu cầu**
1. Cấu hình `images` whitelist domain tin cậy.
2. Cấu hình security headers (X-Frame-Options, CSP, ...).

**Hiện trạng**
- File: `next.config.ts` có:
  - `images.remotePatterns` (MockAPI + localhost).
  - Security headers: CSP, X-Frame-Options, X-Content-Type-Options, HSTS, Permissions-Policy...

**Kết luận**
- **Đạt yêu cầu**.

**Giải thích cấu hình (chi tiết hơn)**
- `images.remotePatterns`: chỉ cho phép tải ảnh từ:
  - `https://*.mockapi.io/**` (ảnh từ MockAPI).
  - `http://localhost:3000` và `https://localhost:3000` (môi trường dev).
- `headers()` thêm các Security Headers:
  - `X-Frame-Options: SAMEORIGIN` chống clickjacking.
  - `X-Content-Type-Options: nosniff` chống MIME sniffing.
  - `X-XSS-Protection: 1; mode=block` bật XSS filter trên một số browser.
  - `Content-Security-Policy`: giới hạn nguồn script/style/img/connect.
  - `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`.
- Các cấu hình performance liên quan:
  - `productionBrowserSourceMaps: false` (giảm lộ source map).
  - `compress: true` (bật gzip).
  - `poweredByHeader: false` (ẩn X-Powered-By).

**Các bước kiểm tra (step-by-step)**
1. Chạy app:
   - `npm run dev` (hoặc `npm run build && npm start`)
2. Kiểm tra **Security Headers** bằng terminal:
   - `curl -I http://localhost:3000`
3. Kiểm tra **Security Headers** bằng DevTools:
   - Mở Chrome → F12 → tab Network → reload trang.
   - Click request `localhost:3000` → tab `Headers` → xem `Response Headers`.
4. Kiểm tra **Image whitelist**:
   - Thử load ảnh từ domain hợp lệ (MockAPI/localhost) → OK.
   - Thử load ảnh từ domain lạ → bị block (Next/Image hoặc CSP).

**Cần chụp (note rõ từng ảnh)**
1. **Ảnh 4.2.1**: File cấu hình `next.config.ts` (đoạn `images.remotePatterns`).
2. **Ảnh 4.2.2**: File cấu hình `next.config.ts` (đoạn `headers()` chứa CSP, X-Frame-Options...).
3. **Ảnh 4.2.3**: Kết quả terminal `curl -I http://localhost:3000` (hiển thị các headers).
4. **Ảnh 4.2.4**: DevTools → Network → Response Headers (chụp phần headers).
5. **Ảnh 4.2.5 (tuỳ chọn)**: Demo ảnh hợp lệ load được (MockAPI/localhost).
6. **Ảnh 4.2.6 (tuỳ chọn)**: Demo ảnh từ domain lạ bị chặn (console warning hoặc không render).

---

## 5) Kết luận chung
- Các phần **API Routes, Middleware, Server Actions, Upload, Docker, Next Config** đều **đạt**.
- Hai phần **SSR danh sách và SSR detail** hiện tại vẫn là **Client Components** → cần chỉnh nếu giảng viên yêu cầu đúng SSR.

---

## 6) Danh sách file liên quan (tham chiếu)
- `app/can-bo/page.tsx` (list page)
- `app/can-bo/[id]/page.tsx` (detail page)
- `app/api/can-bo/route.ts`
- `middleware.ts`
- `app/actions/canBo.action.ts`
- `app/actions/upload.action.ts`
- `app/lib/schema.ts`
- `Dockerfile`
- `next.config.ts`

---

## 7) Checklist chụp minh chứng (tóm tắt)
1. `/can-bo` danh sách (table)
2. `/can-bo/[id]` chi tiết
3. `/login` khi chưa token
4. `/ip-check` nhập IP
5. `/ip-blocked` khi IP sai
6. `/admin` khi IP & token hợp lệ
7. Postman/curl: GET/POST/PUT/DELETE `/api/can-bo`
8. Form `/can-bo/new` + lỗi validate
9. Upload `/can-bo/[id]/upload` + chi tiết sau upload
10. Docker build + docker images
11. Security headers (curl -I hoặc DevTools)

---

Nếu bạn muốn mình chỉnh code để chuyển đúng SSR (Server Components) thì nói mình biết, mình sẽ làm và cập nhật báo cáo.
