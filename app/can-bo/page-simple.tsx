"use client";

import { useState, useEffect } from "react";

type CanBo = {
  id: string;
  hoTen: string;
  ngaySinh: string;
  chucVu: string;
  phongBan: string;
  anh?: string;
  hoSo?: string;
};

export default function CanBoPage() {
  const [canBos, setCanBos] = useState<CanBo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchCanBos() {
      try {
        setLoading(true);
        const res = await fetch("/api/can-bo");
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setCanBos(data);
      } catch (err) {
        console.error("Failed to fetch cán bộ:", err);
        setError("Không thể tải danh sách cán bộ");
      } finally {
        setLoading(false);
      }
    }
    fetchCanBos();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Danh sách cán bộ</h1>
      <ul>
        {canBos.map((cb) => (
          <li key={cb.id}>
            {cb.hoTen} - {cb.chucVu} - {cb.phongBan}
          </li>
        ))}
      </ul>
    </div>
  );
}
