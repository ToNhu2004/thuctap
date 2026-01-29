"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data?.message || "Đăng nhập thất bại");
        return;
      }
      router.push("/ip-check");
    } catch {
      setError("Không thể đăng nhập");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.backdrop} aria-hidden="true" />
      <div style={styles.card}>
        <div style={styles.brand}>
          <div style={styles.logo}>CB</div>
          <div>
            <div style={styles.brandTitle}>Cổng quản trị</div>
            <div style={styles.brandSubtitle}>Can-Bo Admin</div>
          </div>
        </div>

        <div style={styles.heading}>
          <h2 style={styles.title}>Đăng nhập hệ thống</h2>
          <p style={styles.subtitle}>
            Vui lòng nhập thông tin để truy cập trung tâm quản trị.
          </p>
        </div>

        <input
          type="text"
          placeholder="Tài khoản"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Đang xử lý..." : "Đăng nhập"}
        </button>

        {error && <p style={styles.error}>{error}</p>}

        <p style={styles.note}>
          Trang này hiển thị khi middleware chặn truy cập.
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    background:
      "radial-gradient(circle at 20% 15%, #dbeafe 0%, #f8fafc 45%, #e2e8f0 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative" as const,
    overflow: "hidden",
  },
  backdrop: {
    position: "absolute" as const,
    inset: 0,
    background:
      "radial-gradient(circle at 75% 20%, rgba(59, 130, 246, 0.18), transparent 55%), radial-gradient(circle at 15% 80%, rgba(14, 165, 233, 0.12), transparent 50%)",
    pointerEvents: "none" as const,
  },
  card: {
    background: "rgba(255, 255, 255, 0.95)",
    padding: "28px 30px 30px",
    width: 360,
    borderRadius: 18,
    textAlign: "left" as const,
    boxShadow: "0 24px 50px rgba(15, 23, 42, 0.12)",
    border: "1px solid rgba(148, 163, 184, 0.35)",
    position: "relative" as const,
    zIndex: 1,
    fontFamily: "'Space Grotesk', 'Manrope', 'Segoe UI', sans-serif",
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
    fontSize: 14,
    fontWeight: 700,
    color: "#0f172a",
  },
  brandSubtitle: {
    fontSize: 12,
    color: "rgba(71, 85, 105, 0.75)",
    letterSpacing: 1.2,
    textTransform: "uppercase" as const,
  },
  heading: {
    marginTop: 18,
    marginBottom: 20,
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
    color: "#0f172a",
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 0,
    fontSize: 13,
    color: "rgba(71, 85, 105, 0.85)",
    lineHeight: 1.5,
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    marginBottom: 12,
    fontSize: 14,
    borderRadius: 10,
    border: "1px solid rgba(148, 163, 184, 0.4)",
    outline: "none",
    background: "rgba(248, 250, 252, 0.9)",
  },
  button: {
    width: "100%",
    padding: "10px 12px",
    background:
      "linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(14, 165, 233, 0.95))",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
  },
  error: {
    marginTop: 10,
    fontSize: 12,
    color: "#b91c1c",
  },
  note: {
    marginTop: 12,
    fontSize: 12,
    color: "rgba(71, 85, 105, 0.8)",
  },
};
