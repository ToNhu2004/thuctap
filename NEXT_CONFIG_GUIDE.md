# 🔒 Next.js Security & Performance Config Guide

## 📋 Nội dung

1. [Image Optimization](#image-optimization)
2. [Security Headers](#security-headers)
3. [Performance Optimization](#performance-optimization)
4. [Testing Headers](#testing-headers)

---

## 🖼️ Image Optimization

### Mục đích

Chỉ cho phép load ảnh từ các domain **tin cậy** để:

- ✅ Tăng bảo mật
- ✅ Kiểm soát ảnh ngoài
- ✅ Tối ưu kích thước

### Cấu hình

```typescript
images: {
  remotePatterns: [
    // ✅ Cho phép load từ MockAPI
    {
      protocol: "https",
      hostname: "*.mockapi.io",
      pathname: "/**",
    },
    // ✅ Cho phép localhost (development)
    {
      protocol: "https",
      hostname: "localhost",
      port: "3000",
    },
  ],

  // Tối ưu hóa format
  formats: ["image/avif", "image/webp"],

  // Cache 31 ngày
  minimumCacheTTL: 60 * 60 * 24 * 31,
}
```

### Cách sử dụng

```tsx
import Image from "next/image";

// ✅ Hợp lệ - từ domain tin cậy
<Image
  src="https://6965bf71f6de16bde44afe7d.mockapi.io/image.jpg"
  alt="Avatar"
  width={100}
  height={100}
/>

// ❌ Sẽ bị block - không trong danh sách
<Image
  src="https://untrusted-domain.com/image.jpg"
  alt="Avatar"
  width={100}
  height={100}
/>
```

### Thêm domain mới

```typescript
// Nếu muốn thêm domain khác
remotePatterns: [
  {
    protocol: "https",
    hostname: "your-domain.com",
  },
];
```

---

## 🔒 Security Headers

### 1️⃣ X-Frame-Options (Chống Clickjacking)

```
X-Frame-Options: SAMEORIGIN
```

**Giải thích:**

- Chỉ cho phép embed page trong `<iframe>` từ cùng domain
- Ngăn chặn clickjacking attack

**Các giá trị:**

- `DENY` - Không cho phép embed
- `SAMEORIGIN` - Chỉ từ cùng domain ✅
- `ALLOW-FROM https://example.com` - Từ domain cụ thể

---

### 2️⃣ X-Content-Type-Options (Chống MIME Sniffing)

```
X-Content-Type-Options: nosniff
```

**Giải thích:**

- Bắt buộc browser tuân theo Content-Type header
- Ngăn browser tự phát hiện MIME type (có thể unsafe)

**Ví dụ:**

```
GET /file.txt
Content-Type: application/javascript
X-Content-Type-Options: nosniff
```

→ Browser sẽ execute như JS, không phải text

---

### 3️⃣ X-XSS-Protection (Chống XSS)

```
X-XSS-Protection: 1; mode=block
```

**Giải thích:**

- `1` - Bật XSS filter
- `mode=block` - Block page nếu phát hiện XSS

**Ví dụ:**

```
GET /?search=<script>alert('XSS')</script>
X-XSS-Protection: 1; mode=block
```

→ Browser sẽ block page, không render

---

### 4️⃣ Content-Security-Policy (CSP)

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://6965bf71f6de16bde44afe7d.mockapi.io;
  frame-ancestors 'self'
```

**Giải thích:**

| Directive                           | Ý nghĩa                               |
| ----------------------------------- | ------------------------------------- |
| `default-src 'self'`                | Chỉ cho phép resource từ cùng domain  |
| `script-src 'self' 'unsafe-inline'` | Script từ domain + inline script      |
| `img-src 'self' data: https:`       | Ảnh từ domain + data URI + HTTPS      |
| `connect-src`                       | Cho phép fetch/XMLHttpRequest đến API |
| `frame-ancestors 'self'`            | Chỉ embed từ cùng domain              |

**Lợi ích:**

- ✅ Ngăn XSS (inject script từ bên ngoài)
- ✅ Kiểm soát resource load
- ✅ Báo cáo vi phạm

---

### 5️⃣ Referrer-Policy

```
Referrer-Policy: strict-origin-when-cross-origin
```

**Giải thích:**

- Chỉ gửi domain (không gửi full URL) khi cross-origin
- Bảo vệ privacy

**Ví dụ:**

```
Click link từ: https://mysite.com/private/page
Đến: https://external.com

Referrer header gửi:
strict-origin-when-cross-origin → https://mysite.com
no-referrer → (không gửi)
```

---

### 6️⃣ Permissions-Policy

```
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

**Giải thích:**

- Disable camera, microphone, geolocation
- Browser sẽ deny requests từ JavaScript

**Ví dụ:**

```javascript
// Sẽ bị reject vì Permissions-Policy
navigator.mediaDevices
  .getUserMedia({ audio: true })
  .catch((e) => console.log("Denied by policy"));
```

---

### 7️⃣ Strict-Transport-Security (HSTS)

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

**Giải thích:**

- Bắt buộc HTTPS trong 1 năm (31536000 giây)
- Nếu user vào http:// sẽ redirect https://

**Lợi ích:**

- ✅ Chống man-in-the-middle attack
- ✅ Tổn thất bảo mật khi redirect HTTP

---

## ⚡ Performance Optimization

```typescript
swcMinify: true,              // Minify JS/CSS với SWC
productionBrowserSourceMaps: false, // Không gửi source maps
compress: true,               // Gzip compression
poweredByHeader: false,       // Ẩn X-Powered-By header
```

---

## 🧪 Testing Headers

### Cách 1: Dùng curl

```bash
# Xem tất cả response headers
curl -i http://localhost:3000

# Xem header cụ thể
curl -i http://localhost:3000 | grep -i "X-Frame-Options"
```

### Cách 2: DevTools Browser

1. Mở `F12` → `Network`
2. Reload page
3. Click vào request
4. Tab `Response Headers`

![Headers Example](https://example.com/headers.png)

### Cách 3: Online Tools

```
https://securityheaders.com/
→ Paste URL của app
→ Check security score
```

### Cách 4: Test CSP violations

```html
<!-- Sẽ bị block vì không trong CSP -->
<script src="https://evil-domain.com/script.js"></script>

<!-- Check console → CSP violation report -->
```

---

## 📝 Monitoring CSP Violations

Thêm endpoint để log CSP violations:

```typescript
// app/api/csp-report/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  console.error("❌ CSP Violation:", body);

  // Gửi đến monitoring service (Sentry, LogRocket, etc)
  return NextResponse.json({ received: true });
}
```

Update CSP header:

```typescript
{
  key: "Content-Security-Policy",
  value: "...; report-uri /api/csp-report",
}
```

---

## 🎯 Checklist

- ✅ `X-Frame-Options: SAMEORIGIN` - Chống Clickjacking
- ✅ `X-Content-Type-Options: nosniff` - Chống MIME sniffing
- ✅ `X-XSS-Protection: 1; mode=block` - Chống XSS
- ✅ `Content-Security-Policy` - Kiểm soát resource
- ✅ `Referrer-Policy` - Bảo vệ privacy
- ✅ `Permissions-Policy` - Disable risky APIs
- ✅ `Strict-Transport-Security` - Bắt buộc HTTPS
- ✅ Image domain whitelist - Chỉ trusted domains
- ✅ SWC minify + compression - Performance
- ✅ Ẩn version info - Hide X-Powered-By

---

## 🔗 Tài liệu tham khảo

- [OWASP Security Headers](https://owasp.org/www-project-secure-headers/)
- [MDN Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy)
- [Next.js Config Docs](https://nextjs.org/docs/app/api-reference/next-config-js)
- [Security Headers Scanner](https://securityheaders.com/)
