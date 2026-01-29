"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import { themCanBo } from "@/app/actions/canBo.action";
import { useState } from "react";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        ...styles.submitButton,
        opacity: pending ? 0.7 : 1,
        cursor: pending ? "not-allowed" : "pointer",
      }}
    >
      {pending ? "⏳ Đang lưu..." : "✅ Lưu cán bộ"}
    </button>
  );
}

export default function NewCanBoPage() {
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [imagePreview, setImagePreview] = useState<string>("");
  const [pdfName, setPdfName] = useState<string>("");
  const [imageError, setImageError] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");

  async function handleSubmit(formData: FormData) {
    const result = await themCanBo(formData);
    if (result && !result.success) {
      if (result.errors) {
        setErrors(result.errors);
      }
      if (result.message) {
        setServerError(result.message);
      }
    } else {
      setServerError("");
    }
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_IMAGE_SIZE) {
        setImageError("Ảnh không hợp lệ, quá 2 MB");
        setImagePreview("");
        e.target.value = "";
        return;
      }
      setImageError("");
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  function handlePdfChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPdfName(file.name);
    }
  }

  return (
    <div style={styles.pageContainer}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>➕ Thêm cán bộ mới</h1>
        <p style={styles.subtitle}>Nhập thông tin và tài liệu cán bộ</p>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.container}>
        <div style={styles.formCard}>
          {serverError && <p style={styles.errorText}>{serverError}</p>}
          <form action={handleSubmit} style={styles.form}>
            {/* SECTION 1: THÔNG TIN CƠ BẢN */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>👤 Thông tin cơ bản</h3>

              {/* TÊN CÁN BỘ */}
              <div style={styles.formGroup}>
                <label htmlFor="ten" style={styles.label}>
                  Tên cán bộ <span style={styles.required}>*</span>
                </label>
                <input
                  id="ten"
                  name="ten"
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn A"
                  required
                  style={styles.input}
                />
                {errors.ten && <p style={styles.errorText}>{errors.ten[0]}</p>}
              </div>

              {/* NGÀY SINH */}
              <div style={styles.formGroup}>
                <label htmlFor="ngaySinh" style={styles.label}>
                  Ngày sinh <span style={styles.required}>*</span>
                </label>
                <input
                  id="ngaySinh"
                  name="ngaySinh"
                  type="date"
                  required
                  style={styles.input}
                />
                {errors.ngaySinh && (
                  <p style={styles.errorText}>{errors.ngaySinh[0]}</p>
                )}
              </div>

              {/* CHỨC VỤ */}
              <div style={styles.formGroup}>
                <label htmlFor="chucVu" style={styles.label}>
                  Chức vụ <span style={styles.required}>*</span>
                </label>
                <input
                  id="chucVu"
                  name="chucVu"
                  type="text"
                  placeholder="Ví dụ: Trưởng phòng"
                  required
                  style={styles.input}
                />
                {errors.chucVu && (
                  <p style={styles.errorText}>{errors.chucVu[0]}</p>
                )}
              </div>

              {/* PHÒNG BAN */}
              <div style={styles.formGroup}>
                <label htmlFor="phongBan" style={styles.label}>
                  Phòng ban <span style={styles.required}>*</span>
                </label>
                <input
                  id="phongBan"
                  name="phongBan"
                  type="text"
                  placeholder="Ví dụ: Phòng Kỹ thuật"
                  required
                  style={styles.input}
                />
                {errors.phongBan && (
                  <p style={styles.errorText}>{errors.phongBan[0]}</p>
                )}
              </div>
            </div>

            {/* DIVIDER */}
            <div style={styles.divider}></div>

            {/* SECTION 2: TÀI LIỆU & HÌNH ẢNH */}
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>📁 Tài liệu & Hình ảnh</h3>

              {/* UPLOAD ẢNH */}
              <div style={styles.formGroup}>
                <label htmlFor="image" style={styles.label}>
                  🖼️ Ảnh đại diện (JPG/PNG, max 2MB)
                </label>
                <input
                  id="image"
                  name="image"
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleImageChange}
                  style={styles.fileInput}
                />
                {imageError && <p style={styles.errorText}>{imageError}</p>}
                {imagePreview && (
                  <div style={styles.previewContainer}>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      style={styles.preview}
                    />
                    <p style={styles.previewText}>✅ Ảnh đã chọn</p>
                  </div>
                )}
              </div>

              {/* UPLOAD PDF */}
              <div style={styles.formGroup}>
                <label htmlFor="pdf" style={styles.label}>
                  📄 Quyết định bổ nhiệm (PDF, max 2MB)
                </label>
                <input
                  id="pdf"
                  name="pdf"
                  type="file"
                  accept=".pdf"
                  onChange={handlePdfChange}
                  style={styles.fileInput}
                />
                {pdfName && <p style={styles.pdfText}>✅ {pdfName}</p>}
              </div>
            </div>

            {/* DIVIDER */}
            <div style={styles.divider}></div>

            {/* BUTTONS */}
            <div style={styles.formActions}>
              <SubmitButton />
              <Link href="/can-bo" style={styles.cancelButton}>
                ← Trở về danh sách
              </Link>
            </div>
          </form>

          {/* INFO BOX */}
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>💡 Lưu ý:</p>
            <ul style={styles.infoList}>
              <li>✅ Tên phải có ít nhất 3 ký tự</li>
              <li>✅ Ngày sinh phải là ngày hợp lệ</li>
              <li>✅ Chức vụ không được để trống</li>
              <li>✅ Phòng ban không được để trống</li>
              <li>
                ✅ Ảnh: JPG/PNG, tối đa <strong>2MB</strong>
              </li>
              <li>
                ✅ PDF: Tối đa <strong>2MB</strong>
              </li>
              <li>
                ✅ Tài liệu <strong>không bắt buộc</strong>
              </li>
              <li>
                ✅ File được lưu vào <code>public/uploads</code>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
  } as React.CSSProperties,

  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "40px 20px",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
    textAlign: "center",
  } as React.CSSProperties,

  pageTitle: {
    fontSize: 32,
    fontWeight: "bold",
    margin: "0 0 8px 0",
  } as React.CSSProperties,

  subtitle: {
    fontSize: 14,
    opacity: 0.9,
    margin: 0,
  } as React.CSSProperties,

  container: {
    maxWidth: 700,
    margin: "0 auto",
    padding: "40px 20px",
  } as React.CSSProperties,

  formCard: {
    backgroundColor: "white",
    borderRadius: 12,
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    padding: "40px",
  } as React.CSSProperties,

  form: {
    display: "grid",
    gap: 0,
    marginBottom: 32,
  } as React.CSSProperties,

  section: {
    paddingBottom: 24,
  } as React.CSSProperties,

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#212529",
    margin: "0 0 20px 0",
    paddingBottom: 12,
    borderBottom: "2px solid #e9ecef",
  } as React.CSSProperties,

  formGroup: {
    display: "grid",
    gap: 8,
    marginBottom: 20,
  } as React.CSSProperties,

  label: {
    fontSize: 14,
    fontWeight: 600,
    color: "#212529",
  } as React.CSSProperties,

  required: {
    color: "#dc3545",
  } as React.CSSProperties,

  input: {
    padding: "12px 16px",
    fontSize: 14,
    border: "1px solid #e9ecef",
    borderRadius: 8,
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  } as React.CSSProperties,

  fileInput: {
    padding: "8px",
    fontSize: 12,
    border: "2px dashed #667eea",
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    cursor: "pointer",
  } as React.CSSProperties,

  previewContainer: {
    marginTop: 12,
    textAlign: "center",
  } as React.CSSProperties,

  preview: {
    maxWidth: "100%",
    maxHeight: 200,
    borderRadius: 8,
    border: "2px solid #667eea",
  } as React.CSSProperties,

  previewText: {
    fontSize: 12,
    color: "#10b981",
    margin: "8px 0 0 0",
    fontWeight: 600,
  } as React.CSSProperties,

  pdfText: {
    fontSize: 12,
    color: "#10b981",
    margin: "8px 0 0 0",
    fontWeight: 600,
  } as React.CSSProperties,

  errorText: {
    color: "#dc3545",
    fontSize: 12,
    margin: 0,
  } as React.CSSProperties,

  divider: {
    height: 1,
    backgroundColor: "#e9ecef",
    margin: "24px 0",
  } as React.CSSProperties,

  formActions: {
    display: "grid",
    gap: 12,
    gridTemplateColumns: "1fr 1fr",
  } as React.CSSProperties,

  submitButton: {
    backgroundColor: "#667eea",
    color: "white",
    padding: "12px 24px",
    fontSize: 14,
    fontWeight: 600,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    transition: "background-color 0.2s",
  } as React.CSSProperties,

  cancelButton: {
    backgroundColor: "#f0f0f0",
    color: "#333",
    padding: "12px 24px",
    fontSize: 14,
    fontWeight: 600,
    border: "none",
    borderRadius: 8,
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.2s",
  } as React.CSSProperties,

  infoBox: {
    backgroundColor: "#f0f4ff",
    border: "1px solid #d0dcff",
    borderRadius: 8,
    padding: "16px",
    color: "#333",
  } as React.CSSProperties,

  infoTitle: {
    margin: "0 0 12px 0",
    fontSize: 14,
    fontWeight: 600,
  } as React.CSSProperties,

  infoList: {
    margin: 0,
    paddingLeft: 20,
    fontSize: 13,
    color: "#555",
  } as React.CSSProperties,
};
