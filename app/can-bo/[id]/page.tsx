"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type CanBo = {
  id: string;
  hoTen: string;
  ngaySinh: string;
  chucVu: string;
  phongBan: string;
  anh?: string | null;
  hoSo?: string | null;
};

const MOCK_API_URL = "https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo";

export default function CanBoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [canBo, setCanBo] = useState<CanBo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchCanBo() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${MOCK_API_URL}/${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        if (res.status === 404) {
          throw new Error("Không tìm thấy cán bộ.");
        }
        if (!res.ok) {
          throw new Error("Không thể tải dữ liệu cán bộ.");
        }
        const data = (await res.json()) as CanBo;
        if (active) {
          setCanBo(data);
        }
      } catch (err) {
        if (active) {
          setCanBo(null);
          setError(
            err instanceof Error ? err.message : "Lỗi kết nối. Vui lòng thử lại.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (id) {
      fetchCanBo();
    }

    return () => {
      active = false;
    };
  }, [id]);

  async function handleDelete() {
    const ok = window.confirm("Xóa cán bộ này?");
    if (!ok) return;
    try {
      setDeleting(true);
      const res = await fetch("/api/can-bo", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        throw new Error(`Delete failed: ${res.status}`);
      }
      router.push("/can-bo");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div style={styles.pageContainer}>
        <p style={{ textAlign: "center" }}>Đang tải...</p>
      </div>
    );
  }

  if (!canBo) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.errorCard}>
          <p style={styles.errorIcon}>!</p>
          <h2 style={styles.errorTitle}>Không thể hiển thị cán bộ</h2>
          <p style={styles.errorText}>{error || "Vui lòng thử lại."}</p>
          <Link href="/can-bo" style={styles.backButton}>
            Quay lại danh sách
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <Link href="/can-bo" style={styles.backButton}>
        Quay lại danh sách
      </Link>
      <div style={styles.actionBar}>
        <Link href={`/can-bo/${canBo.id}/edit`} style={styles.editButton}>
          Sửa
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          style={{
            ...styles.deleteButton,
            opacity: deleting ? 0.6 : 1,
            cursor: deleting ? "not-allowed" : "pointer",
          }}
        >
          {deleting ? "Đang xóa..." : "Xóa"}
        </button>
      </div>

      <div style={styles.mainCard}>
        <div style={styles.headerSection}>
          <div style={styles.avatarContainer}>
            {canBo.anh ? (
              <img
                src={canBo.anh}
                alt={canBo.hoTen}
                style={styles.avatarImage}
              />
            ) : (
              <div style={styles.avatar}>
                {canBo.hoTen.charAt(0).toUpperCase()}
              </div>
            )}
            <div style={styles.statusBadge}>Đang hoạt động</div>
          </div>

          <div style={styles.headerInfo}>
            <h1 style={styles.name}>{canBo.hoTen}</h1>
            <p style={styles.position}>{canBo.chucVu}</p>
            <p style={styles.id}>ID: {canBo.id}</p>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.infoSection}>
          <div style={styles.infoGroup}>
            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>🏢</span>
              <div>
                <p style={styles.infoLabel}>Phòng ban</p>
                <p style={styles.infoValue}>{canBo.phongBan}</p>
              </div>
            </div>

            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>📅</span>
              <div>
                <p style={styles.infoLabel}>Ngày sinh</p>
                <p style={styles.infoValue}>{canBo.ngaySinh}</p>
              </div>
            </div>
          </div>

          <div style={styles.infoGroup}>
            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>💼</span>
              <div>
                <p style={styles.infoLabel}>Chức vụ</p>
                <p style={styles.infoValue}>{canBo.chucVu}</p>
              </div>
            </div>

            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>🆔</span>
              <div>
                <p style={styles.infoLabel}>Mã cán bộ</p>
                <p style={styles.infoValue}>{canBo.id}</p>
              </div>
            </div>
          </div>
        </div>

        {canBo.anh && (
          <>
            <div style={styles.divider}></div>
            <div style={styles.fileSection}>
              <h3 style={styles.fileSectionTitle}>Ảnh đại diện</h3>
              <img
                src={canBo.anh}
                alt={canBo.hoTen}
                style={styles.imagePreview}
              />
            </div>
          </>
        )}

        {canBo.hoSo && (
          <>
            <div style={styles.divider}></div>
            <div style={styles.fileSection}>
              <h3 style={styles.fileSectionTitle}>Hồ sơ cán bộ</h3>
              <a
                href={canBo.hoSo}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.pdfLink}
              >
                Tải file
              </a>
            </div>
          </>
        )}

        <div style={styles.footer}>
          <p style={styles.footerText}>Cập nhật: 14/01/2026</p>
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
    color: "#4f46e5",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 24,
  } as React.CSSProperties,

  actionBar: {
    display: "flex",
    gap: 12,
    marginBottom: 24,
  } as React.CSSProperties,

  editButton: {
    display: "inline-block",
    backgroundColor: "#f59e0b",
    color: "white",
    padding: "8px 12px",
    borderRadius: 6,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 600,
  } as React.CSSProperties,

  deleteButton: {
    backgroundColor: "#ef4444",
    color: "white",
    padding: "8px 12px",
    borderRadius: 6,
    border: "none",
    fontSize: 14,
    fontWeight: 600,
  } as React.CSSProperties,

  mainCard: {
    maxWidth: 820,
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: 16,
    boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
    overflow: "hidden",
  } as React.CSSProperties,

  headerSection: {
    background: "linear-gradient(135deg, #4338ca 0%, #2563eb 100%)",
    color: "white",
    padding: 40,
    display: "flex",
    gap: 24,
    alignItems: "center",
  } as React.CSSProperties,

  avatarContainer: {
    position: "relative",
  } as React.CSSProperties,

  avatar: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 40,
    fontWeight: "bold",
    border: "3px solid white",
  } as React.CSSProperties,

  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    border: "3px solid white",
    objectFit: "cover",
  } as React.CSSProperties,

  statusBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#10b981",
    color: "white",
    padding: "4px 10px",
    borderRadius: 999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 600,
    border: "3px solid white",
  } as React.CSSProperties,

  headerInfo: {
    flex: 1,
  } as React.CSSProperties,

  name: {
    fontSize: 28,
    fontWeight: "bold",
    margin: "0 0 8px 0",
  } as React.CSSProperties,

  position: {
    fontSize: 16,
    opacity: 0.95,
    margin: "0 0 8px 0",
  } as React.CSSProperties,

  id: {
    fontSize: 12,
    opacity: 0.85,
    margin: 0,
  } as React.CSSProperties,

  divider: {
    height: 1,
    backgroundColor: "#e9ecef",
  } as React.CSSProperties,

  infoSection: {
    padding: 40,
  } as React.CSSProperties,

  infoGroup: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
    marginBottom: 24,
  } as React.CSSProperties,

  infoItem: {
    display: "flex",
    gap: 12,
  } as React.CSSProperties,

  infoIcon: {
    fontSize: 28,
    minWidth: 40,
  } as React.CSSProperties,

  infoLabel: {
    fontSize: 12,
    color: "#6b7280",
    margin: "0 0 4px 0",
    textTransform: "uppercase",
    fontWeight: 600,
  } as React.CSSProperties,

  infoValue: {
    fontSize: 16,
    fontWeight: 600,
    color: "#111827",
    margin: 0,
  } as React.CSSProperties,

  fileSection: {
    padding: 40,
    backgroundColor: "#f8fafc",
  } as React.CSSProperties,

  fileSectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    margin: "0 0 16px 0",
  } as React.CSSProperties,

  imagePreview: {
    maxWidth: "100%",
    maxHeight: 300,
    borderRadius: 8,
    marginBottom: 12,
  } as React.CSSProperties,

  pdfLink: {
    display: "inline-block",
    backgroundColor: "#4338ca",
    color: "white",
    padding: "10px 16px",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 600,
    marginRight: 8,
    marginBottom: 8,
  } as React.CSSProperties,

  footer: {
    padding: 20,
    backgroundColor: "#f8fafc",
    borderTop: "1px solid #e5e7eb",
    textAlign: "center",
  } as React.CSSProperties,

  footerText: {
    fontSize: 12,
    color: "#6b7280",
    margin: 0,
  } as React.CSSProperties,

  errorCard: {
    maxWidth: 420,
    margin: "80px auto 0",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 32,
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  } as React.CSSProperties,

  errorIcon: {
    fontSize: 36,
    margin: "0 0 12px 0",
    color: "#ef4444",
  } as React.CSSProperties,

  errorTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 8px 0",
  } as React.CSSProperties,

  errorText: {
    fontSize: 14,
    color: "#6b7280",
    margin: "0 0 20px 0",
  } as React.CSSProperties,
};
