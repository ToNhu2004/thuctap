# Hướng dẫn cho AI Agents - Can Bo SSR

## Tổng quan dự án

Dự án **Can Bo SSR** là một hệ thống quản lý cán bộ được xây dựng với **Next.js 16** + **TypeScript**. Ứng dụng sử dụng **Server-Side Rendering (SSR)** để hiển thị danh sách nhân viên từ API, hỗ trợ tạo mới, cập nhật thông tin và upload file.

**Tech Stack:**

- Next.js 16.1.1 (App Router, Server Actions)
- React 19.2.3
- TypeScript 5.9.3
- Zod 4.3.5 (validation)
- Tailwind CSS 4
- MockAPI.io (external API)

## Kiến trúc ứng dụng

### Data Flow & API Integration

- **API Source**: MockAPI (`https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo`)
- **Fallback Data**: `testData` array được sử dụng khi API không khả dụng
- **Route**: `app/api/can-bo/route.ts` - proxy layer quản lý GET/POST/PUT/DELETE
- **Client Fetch**: `app/can-bo/page.tsx` gọi API với `cache: "no-store"` để luôn lấy dữ liệu mới

### File Structure Patterns

```
app/
  ├── actions/          # Server Actions (form submission, uploads)
  ├── api/             # API routes (API wrappers)
  ├── lib/             # Shared utilities & schemas (Zod validation)
  ├── can-bo/          # Main feature module
  │   ├── page.tsx     # List page (async component)
  │   ├── new/         # Create form
  │   └── [id]/        # Dynamic detail pages
  └── login/           # Authentication page (middleware protected)
```

## Quy tắc & Patterns chính

### 1. Server Actions (app/actions/)

- **Quy tắc**: Mỗi action bắt đầu với `"use server"` ở dòng đầu
- **Pattern**: FormData → Zod validation → File upload → Revalidate cache → Redirect
- **Ví dụ**: `themCanBo()` (thêm cán bộ), `uploadFile()` (upload file)
- **Revalidation**: Sử dụng `revalidatePath("/can-bo")` sau mỗi thay đổi dữ liệu
- **Error Handling**: Return object `{ success: boolean, errors: {}, message: string }`

```typescript
// Pattern từ app/actions/canBo.action.ts
export async function themCanBo(formData: FormData) {
  // 1. Extract & trim dữ liệu
  const ten = formData.get("ten")?.toString().trim() ?? "";

  // 2. Validate với Zod
  const result = canBoSchema.safeParse(data);
  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors };
  }

  // 3. Xử lý file nếu có
  // 4. Revalidate & redirect
  revalidatePath("/can-bo");
  redirect("/can-bo");
}
```

### 2. Validation Schema (app/lib/schema.ts)

- **Tool**: Zod là standard cho validation
- **Location**: Tất cả schemas nằm trong `app/lib/schema.ts`
- **Pattern**: Tên schema theo format `{entity}Schema`
- **Custom Messages**: Tiếng Việt cho tất cả error messages

```typescript
export const canBoSchema = z.object({
  ten: z.string().min(3, "Tên phải có ít nhất 3 ký tự"),
  ngaySinh: z.string().refine((value) => !isNaN(Date.parse(value)), {...}),
  chucVu: z.string().min(2, "Chức vụ không được để trống"),
});
```

### 3. File Upload Pattern

- **Locations**:
  - Images: `public/uploads/images/`
  - PDFs: `public/uploads/pdfs/`
- **Size Limits**: Images 2MB, PDFs 5MB
- **Validation**: Server-side check kích thước và MIME type
- **Naming**: Sử dụng timestamp hoặc canBoId để tránh conflict
- **Server Action**: `uploadFile(formData, type: "image" | "pdf", canBoId)`

### 4. Async Components

- **Pattern**: `app/can-bo/page.tsx` là async component, fetch dữ liệu trực tiếp
- **Cache**: `cache: "no-store"` để luôn lấy dữ liệu mới từ API
- **Error Handling**: Try-catch với fallback tới `testData`

```typescript
async function getCanBo(): Promise<CanBo[]> {
  try {
    const res = await fetch(
      "https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo",
      { cache: "no-store" }
    );
    if (!res.ok) return testData;
    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return testData;
  }
}
```

### 5. Logging Style

- Project sử dụng emoji + descriptive logs:
  - `📥` - Input/request
  - `📋` - Data/information
  - `📁` - Files
  - `✅` - Success
  - `❌` - Error
  - `📂` - Folder operations
  - `📏` - Size limits

## Workflow phát triển

### Dev Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm start        # Run production build locally
npm run lint     # Run ESLint
```

### Cấu trúc Path Alias

`@/*` → root của dự án

- `@/app/lib/schema.ts` → `app/lib/schema.ts`
- Luôn sử dụng path alias thay vì relative paths

## Các điểm quan trọng cần nhớ

### ❌ Anti-patterns (tránh)

1. **Không fetch data từ client-side** khi có thể async server component
2. **Không hardcode URLs** - sử dụng constants hoặc environment variables
3. **Không skip validation** - tất cả inputs phải validate với Zod
4. **Không forget revalidatePath** - khi thay đổi dữ liệu
5. **Không upload file client-side** - luôn sử dụng server actions

### ✅ Best practices

1. **Luôn validate FormData** trước khi xử lý
2. **Trim strings** từ form inputs
3. **Provide fallback data** cho async components
4. **Use try-catch** cho file operations
5. **Log operations** với emoji descriptive message
6. **Revalidate paths** sau mỗi data mutation

## Authentication

- **Status**: Middleware chặn truy cập chưa được implement hoàn chỉnh
- **Login page**: `app/login/page.tsx` (hiển thị khi middleware intercept)
- **Middleware**: `middleware.ts` (cần implement logic authentication)

## Ngôn ngữ & UI

- **Language**: Tiếng Việt
- **CSS**: Tailwind + inline styles (mix pattern hiện tại)
- **Styling Convention**: Component sử dụng cả `className=""` và `style={}` (consolidate khi refactor)

---

**Last Updated**: January 2026 | Next.js 16 | SSR with File Uploads
