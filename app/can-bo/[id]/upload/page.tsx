"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { uploadFile } from "@/app/actions/upload.action";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_PDF_SIZE = 2 * 1024 * 1024; // 2MB

export default function UploadPage() {
  const params = useParams();
  const id = params.id as string;

  const [loadingImage, setLoadingImage] = useState(false);
  const [loadingPDF, setLoadingPDF] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleUploadImage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoadingImage(true);
    setError("");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File | null;
    if (file && file.size > MAX_IMAGE_SIZE) {
      setError("Ảnh không hợp lệ, quá 2 MB");
      setLoadingImage(false);
      return;
    }
    const result = await uploadFile(formData, "image", id);

    if (result.success) {
      setMessage("✅ " + result.message);
      setTimeout(() => (window.location.href = `/can-bo/${id}`), 2000);
    } else {
      setError("❌ " + result.message);
    }
    setLoadingImage(false);
  }

  async function handleUploadPDF(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoadingPDF(true);
    setError("");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File | null;
    if (file && file.size > MAX_PDF_SIZE) {
      setError("PDF không hợp lệ, quá 2 MB");
      setLoadingPDF(false);
      return;
    }
    const result = await uploadFile(formData, "pdf", id);

    if (result.success) {
      setMessage("✅ " + result.message);
      setTimeout(() => (window.location.href = `/can-bo/${id}`), 2000);
    } else {
      setError("❌ " + result.message);
    }
    setLoadingPDF(false);
  }

  return (
    <div style={styles.pageContainer}>
      <Link href={`/can-bo/${id}`} style={styles.backButton}>
        ← Quay lại chi tiết
      </Link>

      <div style={styles.card}>
        <h1 style={styles.title}>📤 Tải lên tài liệu</h1>
        <p style={styles.subtitle}>Cán bộ ID: {id}</p>

        {message && <div style={styles.successBox}>{message}</div>}
        {error && <div style={styles.errorBox}>{error}</div>}

        <div style={styles.uploadGrid}>
          {/* UPLOAD IMAGE */}
          <div style={styles.uploadCard}>
            <h3 style={styles.uploadTitle}>🖼️ Ảnh đại diện</h3>
            <p style={styles.uploadDesc}>JPG, PNG (tối đa 2MB)</p>

            <form onSubmit={handleUploadImage} style={styles.form}>
              <input
                type="file"
                name="file"
                accept=".jpg,.jpeg,.png"
                required
                style={styles.fileInput}
              />
              <button
                type="submit"
                disabled={loadingImage}
                style={{
                  ...styles.submitBtn,
                  opacity: loadingImage ? 0.6 : 1,
                  cursor: loadingImage ? "not-allowed" : "pointer",
                }}
              >
                {loadingImage ? "⏳ Đang tải..." : "Tải ảnh lên"}
              </button>
            </form>
          </div>

          {/* UPLOAD PDF */}
          <div style={styles.uploadCard}>
            <h3 style={styles.uploadTitle}>📄 Quyết định bổ nhiệm</h3>
            <p style={styles.uploadDesc}>PDF (tối đa 2MB)</p>

            <form onSubmit={handleUploadPDF} style={styles.form}>
              <input
                type="file"
                name="file"
                accept=".pdf"
                required
                style={styles.fileInput}
              />
              <button
                type="submit"
                disabled={loadingPDF}
                style={{
                  ...styles.submitBtn,
                  opacity: loadingPDF ? 0.6 : 1,
                  cursor: loadingPDF ? "not-allowed" : "pointer",
                }}
              >
                {loadingPDF ? "⏳ Đang tải..." : "Tải PDF lên"}
              </button>
            </form>
          </div>
        </div>

        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>💡 Lưu ý:</p>
          <ul style={styles.infoList}>
            <li>
              ✅ Ảnh: JPG/PNG, tối đa <strong>2MB</strong>
            </li>
            <li>
              ✅ PDF: Tối đa <strong>2MB</strong>
            </li>
            <li>
              ✅ Validation xảy ra <strong>trên Server</strong>
            </li>
            <li>
              ✅ File được lưu vào <code>public/uploads</code>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    padding: "20px",
  } as React.CSSProperties,

  backButton: {
    display: "inline-block",
    color: "#667eea",
    textDecoration: "none",
    fontWeight: 600,
    marginBottom: 24,
  } as React.CSSProperties,

  card: {
    maxWidth: 800,
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 40,
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  } as React.CSSProperties,

  title: {
    fontSize: 28,
    fontWeight: "bold",
    margin: "0 0 8px 0",
    color: "#212529",
  } as React.CSSProperties,

  subtitle: {
    fontSize: 14,
    color: "#6c757d",
    margin: "0 0 24px 0",
  } as React.CSSProperties,

  successBox: {
    backgroundColor: "#d4edda",
    border: "1px solid #c3e6cb",
    color: "#155724",
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
  } as React.CSSProperties,

  errorBox: {
    backgroundColor: "#f8d7da",
    border: "1px solid #f5c6cb",
    color: "#721c24",
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
  } as React.CSSProperties,

  uploadGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
    marginBottom: 32,
  } as React.CSSProperties,

  uploadCard: {
    border: "2px solid #e9ecef",
    borderRadius: 8,
    padding: 20,
    textAlign: "center",
  } as React.CSSProperties,

  uploadTitle: {
    fontSize: 16,
    fontWeight: "bold",
    margin: "0 0 8px 0",
  } as React.CSSProperties,

  uploadDesc: {
    fontSize: 12,
    color: "#6c757d",
    margin: "0 0 20px 0",
  } as React.CSSProperties,

  form: {
    display: "grid",
    gap: 12,
  } as React.CSSProperties,

  fileInput: {
    padding: 8,
    border: "1px solid #dee2e6",
    borderRadius: 4,
    fontSize: 12,
  } as React.CSSProperties,

  submitBtn: {
    backgroundColor: "#667eea",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: 4,
    fontWeight: 600,
    cursor: "pointer",
  } as React.CSSProperties,

  infoBox: {
    backgroundColor: "#f0f4ff",
    border: "1px solid #d0dcff",
    borderRadius: 8,
    padding: 16,
  } as React.CSSProperties,

  infoTitle: {
    fontSize: 14,
    fontWeight: 600,
    margin: "0 0 12px 0",
  } as React.CSSProperties,

  infoList: {
    margin: 0,
    paddingLeft: 20,
    fontSize: 13,
  } as React.CSSProperties,
};
