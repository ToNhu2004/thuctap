"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type CanBo = {
  id: string;
  hoTen: string;
  ngaySinh: string;
  chucVu: string;
  phongBan: string;
  anh?: string;
  hoSo?: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [canBos, setCanBos] = useState<CanBo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/can-bo");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as CanBo[];
        if (isMounted) {
          setCanBos(data);
        }
      } catch (err) {
        if (isMounted) {
          setError("Không thể tải dữ liệu cán bộ");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const departmentCount = useMemo(
    () => new Set(canBos.map((cb) => cb.phongBan)).size,
    [canBos]
  );

  async function handleLogout() {
    try {
      await fetch("/api/logout", { method: "POST" });
    } finally {
      router.replace("/login");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.backdrop} aria-hidden="true" />
      <div style={styles.layout}>
        <aside style={styles.sidebar}>
          <div style={styles.brand}>
            <div style={styles.logo}>CB</div>
            <div>
              <div style={styles.brandTitle}>Quản trị Cán bộ</div>
              <div style={styles.brandSubtitle}>Trung tâm vận hành</div>
            </div>
          </div>

          <div style={styles.navSection}>
            <div style={styles.navLabel}>Không gian làm việc</div>
            <button style={{ ...styles.navItem, ...styles.navItemActive }}>
              Tổng quan
            </button>
            <button style={styles.navItem}>Quản lý cán bộ</button>
            <button style={styles.navItem}>Báo cáo</button>
            <button style={styles.navItem}>Bảo mật</button>
            <button style={styles.navItem}>Cài đặt</button>
          </div>

          <div style={styles.navSection}>
            <div style={styles.navLabel}>Thao tác nhanh</div>
            <Link href="/can-bo" style={styles.primaryLink}>
              Mở danh sách cán bộ
            </Link>
          </div>

          <div style={styles.sidebarFooter}>
            <div style={styles.statusBadge}>
              Hệ thống: <strong style={styles.statusStrong}>Ổn định</strong>
            </div>
            <button style={styles.logout} onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        </aside>

        <main style={styles.content}>
          <header style={styles.headerRow}>
            <div>
              <h1 style={styles.title}>Trung tâm quản trị</h1>
              <p style={styles.subtitle}>
                Tập trung vận hành, phê duyệt và theo dõi nhân sự trong một màn
                hình.
              </p>
            </div>
            <div style={styles.headerActions}>
              <Link href="/can-bo" style={styles.outlineButton}>
                Xem cán bộ
              </Link>
              <button style={styles.ghostButton}>Xuất báo cáo</button>
            </div>
          </header>

          {loading && <div style={styles.status}>Đang tải...</div>}
          {error && <div style={styles.error}>{error}</div>}

          {!loading && !error && (
            <>
              <section style={styles.kpiGrid}>
                <div style={styles.kpiCard}>
                  <div style={styles.kpiLabel}>Tổng cán bộ</div>
                  <div style={styles.kpiValue}>{canBos.length}</div>
                  <div style={styles.kpiNote}>Trên tất cả phòng ban</div>
                </div>
                <div style={styles.kpiCard}>
                  <div style={styles.kpiLabel}>Phòng ban</div>
                  <div style={styles.kpiValue}>{departmentCount}</div>
                  <div style={styles.kpiNote}>Đang hoạt động</div>
                </div>
                <div style={styles.kpiCard}>
                  <div style={styles.kpiLabel}>Chờ phê duyệt</div>
                  <div style={styles.kpiValue}>12</div>
                  <div style={styles.kpiNote}>Hồ sơ mới + cập nhật</div>
                </div>
                <div style={styles.kpiCard}>
                  <div style={styles.kpiLabel}>Thời gian hoạt động</div>
                  <div style={styles.kpiValue}>99.98%</div>
                  <div style={styles.kpiNote}>30 ngày gần nhất</div>
                </div>
              </section>

              <section style={styles.heroPanel}>
                <div>
                  <div style={styles.heroTag}>Nhịp vận hành</div>
                  <h2 style={styles.heroTitle}>
                    Trọng tâm hôm nay: cân chỉnh nhân sự và rà soát quyền truy
                    cập.
                  </h2>
                  <p style={styles.heroText}>
                    Ưu tiên cập nhật quan trọng, rà soát phủ phòng ban và đảm
                    bảo hồ sơ tuân thủ chính sách mới nhất.
                  </p>
                  <div style={styles.heroActions}>
                    <Link href="/can-bo" style={styles.primaryButton}>
                      Quản lý cán bộ
                    </Link>
                  </div>
                </div>
                <div style={styles.heroStats}>
                  <div style={styles.statCard}>
                    <div style={styles.statTitle}>Hồ sơ đang hoạt động</div>
                    <div style={styles.statValue}>{canBos.length}</div>
                    <div style={styles.progressTrack}>
                      <div style={{ ...styles.progressFill, width: "82%" }} />
                    </div>
                  </div>
                  <div style={styles.statCard}>
                    <div style={styles.statTitle}>Điểm tuân thủ</div>
                    <div style={styles.statValue}>96%</div>
                    <div style={styles.progressTrack}>
                      <div style={{ ...styles.progressFill, width: "96%" }} />
                    </div>
                  </div>
                  <div style={styles.statCard}>
                    <div style={styles.statTitle}>Rà soát quyền</div>
                    <div style={styles.statValue}>4 đến hạn</div>
                    <div style={styles.progressTrack}>
                      <div style={{ ...styles.progressFill, width: "55%" }} />
                    </div>
                  </div>
                </div>
              </section>

              <section style={styles.gridSplit}>
                <div style={styles.surfaceCard}>
                  <div style={styles.surfaceTitle}>Cập nhật vận hành</div>
                  <div style={styles.surfaceItem}>
                    <div>
                      <div style={styles.surfaceHeadline}>
                        Đồng bộ dữ liệu cán bộ đã hoàn tất
                      </div>
                      <div style={styles.surfaceMeta}>
                        Hoàn tất 28 phút trước
                      </div>
                    </div>
                    <span style={styles.pill}>Hoàn tất</span>
                  </div>
                  <div style={styles.surfaceItem}>
                    <div>
                      <div style={styles.surfaceHeadline}>
                        Rà soát nhân sự phòng ban
                      </div>
                      <div style={styles.surfaceMeta}>
                        3 phòng ban cần cập nhật
                      </div>
                    </div>
                    <span style={styles.pillWarn}>Cần làm</span>
                  </div>
                  <div style={styles.surfaceItem}>
                    <div>
                      <div style={styles.surfaceHeadline}>
                        Xác minh quyền truy cập
                      </div>
                      <div style={styles.surfaceMeta}>
                        4 vai trò chờ xác minh
                      </div>
                    </div>
                    <span style={styles.pillAccent}>Rà soát</span>
                  </div>
                </div>

                <div style={styles.surfaceCard}>
                  <div style={styles.surfaceTitle}>Phủ nhân sự</div>
                  <div style={styles.coverageRow}>
                    <div>
                      <div style={styles.coverageLabel}>Vận hành CNTT</div>
                      <div style={styles.coverageMeta}>Nhân sự ổn định</div>
                    </div>
                    <div style={styles.coverageStat}>92%</div>
                  </div>
                  <div style={styles.coverageRow}>
                    <div>
                      <div style={styles.coverageLabel}>Hỗ trợ kỹ thuật</div>
                      <div style={styles.coverageMeta}>
                        Cần bổ sung 2 vị trí
                      </div>
                    </div>
                    <div style={styles.coverageStat}>68%</div>
                  </div>
                  <div style={styles.coverageRow}>
                    <div>
                      <div style={styles.coverageLabel}>Dịch vụ hành chính</div>
                      <div style={styles.coverageMeta}>Onboarding ổn định</div>
                    </div>
                    <div style={styles.coverageStat}>88%</div>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
      <style jsx>{`
        @keyframes floatGlow {
          0% {
            transform: translateY(0px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-8px);
            opacity: 0.9;
          }
          100% {
            transform: translateY(0px);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at 15% 15%, #eff6ff 0%, #f8fafc 45%, #f1f5f9 100%)",
    color: "#0f172a",
    fontFamily: "'Space Grotesk', 'Manrope', 'Segoe UI', sans-serif",
    position: "relative" as const,
    overflow: "hidden",
  },
  backdrop: {
    position: "absolute" as const,
    inset: 0,
    background:
      "radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.16), transparent 55%), radial-gradient(circle at 10% 80%, rgba(14, 165, 233, 0.12), transparent 50%)",
    pointerEvents: "none" as const,
    animation: "floatGlow 8s ease-in-out infinite",
  },
  layout: {
    position: "relative" as const,
    display: "flex",
    minHeight: "100vh",
    gap: 24,
    padding: "24px 32px 32px",
  },
  sidebar: {
    width: 260,
    background: "rgba(255, 255, 255, 0.92)",
    borderRadius: 18,
    padding: 22,
    border: "1px solid rgba(148, 163, 184, 0.35)",
    display: "flex",
    flexDirection: "column" as const,
    gap: 20,
    backdropFilter: "blur(12px)",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background:
      "linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(14, 165, 233, 0.95))",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    letterSpacing: 1,
    color: "#ffffff",
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0f172a",
  },
  brandSubtitle: {
    fontSize: 12,
    color: "rgba(71, 85, 105, 0.7)",
    letterSpacing: 0.8,
    textTransform: "uppercase" as const,
  },
  navSection: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 8,
  },
  navLabel: {
    fontSize: 11,
    textTransform: "uppercase" as const,
    letterSpacing: 1.4,
    color: "rgba(100, 116, 139, 0.7)",
  },
  navItem: {
    background: "transparent",
    border: "1px solid transparent",
    borderRadius: 10,
    color: "#334155",
    padding: "10px 12px",
    textAlign: "left" as const,
    fontWeight: 500,
    cursor: "pointer",
  },
  navItemActive: {
    background: "rgba(59, 130, 246, 0.12)",
    borderColor: "rgba(59, 130, 246, 0.3)",
    color: "#1e3a8a",
  },
  primaryLink: {
    padding: "10px 12px",
    borderRadius: 10,
    background:
      "linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(14, 165, 233, 0.95))",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 700,
    textAlign: "center" as const,
  },
  sidebarFooter: {
    marginTop: "auto",
    display: "flex",
    flexDirection: "column" as const,
    gap: 12,
  },
  statusBadge: {
    background: "rgba(241, 245, 249, 0.9)",
    borderRadius: 12,
    padding: "10px 12px",
    fontSize: 12,
    color: "rgba(71, 85, 105, 0.9)",
    border: "1px solid rgba(148, 163, 184, 0.3)",
  },
  statusStrong: {
    color: "#16a34a",
  },
  logout: {
    padding: "10px 12px",
    background: "rgba(239, 68, 68, 0.12)",
    color: "#b91c1c",
    border: "1px solid rgba(239, 68, 68, 0.35)",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 600,
  },
  content: {
    flex: 1,
    display: "flex",
    flexDirection: "column" as const,
    gap: 24,
    padding: "10px 16px 24px",
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    flexWrap: "wrap" as const,
  },
  headerActions: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap" as const,
  },
  title: {
    margin: 0,
    fontSize: 32,
    fontWeight: 700,
    color: "#0f172a",
  },
  subtitle: {
    marginTop: 8,
    color: "rgba(71, 85, 105, 0.85)",
    maxWidth: 520,
  },
  outlineButton: {
    padding: "10px 16px",
    borderRadius: 10,
    border: "1px solid rgba(148, 163, 184, 0.6)",
    textDecoration: "none",
    color: "#334155",
    fontWeight: 600,
  },
  ghostButton: {
    padding: "10px 16px",
    borderRadius: 10,
    border: "1px solid rgba(59, 130, 246, 0.35)",
    background: "rgba(59, 130, 246, 0.12)",
    color: "#1d4ed8",
    fontWeight: 600,
    cursor: "pointer",
  },
  status: {
    padding: 16,
    background: "rgba(255, 255, 255, 0.9)",
    borderRadius: 12,
    border: "1px solid rgba(148, 163, 184, 0.35)",
  },
  error: {
    padding: 16,
    background: "rgba(254, 226, 226, 0.9)",
    borderRadius: 12,
    border: "1px solid rgba(239, 68, 68, 0.35)",
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },
  kpiCard: {
    background: "rgba(255, 255, 255, 0.96)",
    padding: 18,
    borderRadius: 16,
    border: "1px solid rgba(148, 163, 184, 0.3)",
    boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
  },
  kpiLabel: {
    fontSize: 12,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
    color: "rgba(100, 116, 139, 0.9)",
  },
  kpiValue: {
    fontSize: 26,
    fontWeight: 700,
    marginTop: 8,
    color: "#0f172a",
  },
  kpiNote: {
    marginTop: 6,
    fontSize: 12,
    color: "rgba(100, 116, 139, 0.85)",
  },
  heroPanel: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 20,
    background:
      "linear-gradient(130deg, rgba(255, 255, 255, 0.95), rgba(219, 234, 254, 0.9))",
    borderRadius: 20,
    padding: 24,
    border: "1px solid rgba(148, 163, 184, 0.35)",
  },
  heroTag: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: 999,
    background: "rgba(59, 130, 246, 0.12)",
    color: "#1d4ed8",
    fontSize: 12,
    letterSpacing: 1.1,
    textTransform: "uppercase" as const,
    marginBottom: 12,
  },
  heroTitle: {
    margin: 0,
    fontSize: 24,
    color: "#0f172a",
  },
  heroText: {
    marginTop: 12,
    marginBottom: 20,
    color: "rgba(71, 85, 105, 0.85)",
    lineHeight: 1.6,
  },
  heroActions: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: 12,
  },
  primaryButton: {
    padding: "10px 16px",
    borderRadius: 12,
    background:
      "linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(14, 165, 233, 0.95))",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 700,
  },
  heroStats: {
    display: "grid",
    gap: 12,
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.92)",
    borderRadius: 14,
    padding: 16,
    border: "1px solid rgba(148, 163, 184, 0.3)",
  },
  statTitle: {
    fontSize: 12,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
    color: "rgba(100, 116, 139, 0.9)",
  },
  statValue: {
    fontSize: 22,
    fontWeight: 700,
    margin: "8px 0 10px",
    color: "#0f172a",
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    background: "rgba(148, 163, 184, 0.35)",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    background: "linear-gradient(90deg, #2563eb, #38bdf8)",
  },
  gridSplit: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 16,
  },
  surfaceCard: {
    background: "rgba(255, 255, 255, 0.96)",
    borderRadius: 18,
    padding: 20,
    border: "1px solid rgba(148, 163, 184, 0.35)",
    display: "grid",
    gap: 14,
  },
  surfaceTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#0f172a",
  },
  surfaceItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    padding: "10px 12px",
    borderRadius: 12,
    background: "rgba(248, 250, 252, 0.9)",
    border: "1px solid rgba(148, 163, 184, 0.25)",
  },
  surfaceHeadline: {
    fontSize: 14,
    color: "#0f172a",
    fontWeight: 600,
  },
  surfaceMeta: {
    fontSize: 12,
    color: "rgba(100, 116, 139, 0.9)",
    marginTop: 4,
  },
  pill: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    background: "rgba(34, 197, 94, 0.15)",
    color: "#15803d",
  },
  pillWarn: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    background: "rgba(245, 158, 11, 0.16)",
    color: "#b45309",
  },
  pillAccent: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    background: "rgba(59, 130, 246, 0.14)",
    color: "#1d4ed8",
  },
  coverageRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid rgba(148, 163, 184, 0.25)",
  },
  coverageLabel: {
    fontWeight: 600,
    color: "#0f172a",
  },
  coverageMeta: {
    fontSize: 12,
    color: "rgba(100, 116, 139, 0.9)",
    marginTop: 4,
  },
  coverageStat: {
    fontSize: 18,
    fontWeight: 700,
    color: "#1d4ed8",
  },
};
