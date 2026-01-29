"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type CanBo = {
  id: string;
  hoTen: string;
  ngaySinh: string;
  chucVu: string;
  phongBan: string;
  anh?: string | null;
  hoSo?: string | null;
};

const ITEMS_PER_PAGE = 10;
const MOCK_API_URL = "https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo";

export default function CanBoPage() {
  const [canBos, setCanBos] = useState<CanBo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPhongBan, setFilterPhongBan] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    async function fetchCanBos() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(MOCK_API_URL, { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Failed to fetch can bo: ${res.status}`);
        }
        const data = (await res.json()) as CanBo[];
        if (active) {
          setCanBos(data);
        }
      } catch {
        if (active) {
          setError("Không thể tải danh sách cán bộ. Vui lòng thử lại.");
          setCanBos([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCanBos();
    return () => {
      active = false;
    };
  }, []);

  const filteredCanBos = useMemo(() => {
    return canBos.filter((cb) => {
      const name = cb.hoTen ?? "";
      const position = cb.chucVu ?? "";
      const dept = cb.phongBan ?? "";
      const matchSearch =
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPhongBan = filterPhongBan === "all" || dept === filterPhongBan;
      return matchSearch && matchPhongBan;
    });
  }, [canBos, filterPhongBan, searchTerm]);

  const totalPages = Math.ceil(filteredCanBos.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCanBos = filteredCanBos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterPhongBan]);

  async function handleDelete(id: string) {
    const ok = window.confirm("Xóa cán bộ này?");
    if (!ok) return;
    try {
      setDeletingId(id);
      const res = await fetch("/api/can-bo", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        throw new Error(`Delete failed: ${res.status}`);
      }
      setCanBos((prev) => prev.filter((cb) => cb.id !== id));
    } finally {
      setDeletingId(null);
    }
  }

  function getInitials(name: string) {
    if (!name) return "?";
    return name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-500">
                CAN BO MANAGEMENT
              </p>
              <h1 className="text-4xl font-semibold text-slate-900 mt-2">
                Quản lý cán bộ
              </h1>
              <p className="text-slate-600 mt-2">
                Tổng quan nhân sự và thông tin phòng ban
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
              >
                Quay lại admin
              </Link>
              <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-2 rounded transition-colors ${
                    viewMode === "grid"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Chế độ lưới"
                >
                  ⊞
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-2 rounded transition-colors ${
                    viewMode === "list"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title="Chế độ danh sách"
                >
                  ☰
                </button>
              </div>
              <Link
                href="/can-bo/new"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm"
              >
                <span className="text-xl">+</span>
                Thêm cán bộ
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {error && (
          <div className="mb-8 rounded-xl border border-red-200 bg-red-50 px-6 py-4 text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-400">
                  TỔNG CÁN BỘ
                </p>
                <p className="text-3xl font-semibold text-slate-900 mt-2">
                  {canBos.length}
                </p>
                <p className="text-sm text-slate-500 mt-1">Toàn bộ nhân sự</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                👤
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-400">
                  PHÒNG BAN
                </p>
                <p className="text-3xl font-semibold text-slate-900 mt-2">
                  {new Set(canBos.map((cb) => cb.phongBan)).size}
                </p>
                <p className="text-sm text-slate-500 mt-1">Số phòng ban</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl">
                🏢
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-400">
                  ĐANG LÀM VIỆC
                </p>
                <p className="text-3xl font-semibold text-slate-900 mt-2">
                  {canBos.length}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Nhân sự hoạt động
                </p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
                ✓
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc chức vụ"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute left-3 top-2.5 text-slate-400">🔍</div>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  ✖
                </button>
              )}
            </div>
            <select
              value={filterPhongBan}
              onChange={(e) => setFilterPhongBan(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tất cả phòng ban</option>
              {Array.from(new Set(canBos.map((cb) => cb.phongBan))).map((pb) => (
                <option key={pb} value={pb}>
                  {pb}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-4 text-sm text-slate-600 flex justify-between items-center">
            <div>
              Hiển thị{" "}
              <strong className="text-slate-900">
                {filteredCanBos.length}
              </strong>{" "}
              / {canBos.length} cán bộ
            </div>
            {totalPages > 1 && (
              <div className="text-xs text-slate-500">
                Trang {currentPage} / {totalPages}
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-600">Đang tải...</div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedCanBos.map((cb, index) => (
              <div
                key={cb.id}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 text-right">
                      <div className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                        {startIndex + index + 1}
                      </div>
                    </div>
                    <div className="flex items-center flex-1">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-base mr-4 flex-shrink-0 overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-500 ring-2 ring-white shadow-md">
                        {cb.anh && !imageErrors[cb.id] ? (
                          <img
                            src={cb.anh}
                            alt={`Avatar ${cb.hoTen}`}
                            className="w-full h-full object-cover"
                            onError={() =>
                              setImageErrors((prev) => ({
                                ...prev,
                                [cb.id]: true,
                              }))
                            }
                          />
                        ) : (
                          getInitials(cb.hoTen)
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {cb.hoTen}
                        </h3>
                        <p className="text-sm text-slate-600">{cb.chucVu}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-slate-600">
                      <span className="mr-2 text-slate-400">🏢</span>
                      <span>{cb.phongBan}</span>
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <span className="mr-2 text-slate-400">📅</span>
                      <span>{cb.ngaySinh}</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs text-slate-500 flex items-center justify-between">
                      <span>ID: {cb.id}</span>
                      <Link
                        href={`/can-bo/${cb.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Xem
                      </Link>
                    </div>
                    <div className="mt-3 flex items-center gap-3 text-sm">
                      <Link
                        href={`/can-bo/${cb.id}/edit`}
                        className="text-amber-600 hover:text-amber-700 font-medium"
                      >
                        Sửa
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(cb.id)}
                        disabled={deletingId === cb.id}
                        className="text-red-600 hover:text-red-700 font-medium disabled:opacity-50"
                      >
                        {deletingId === cb.id ? "Đang xóa..." : "Xóa"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 w-12">
                      STT
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                      Họ tên
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                      Chức vụ
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                      Phòng ban
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                      Ngày sinh
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCanBos.map((cb, index) => (
                    <tr
                      key={cb.id}
                      className="border-b border-slate-200 hover:bg-blue-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                        {startIndex + index + 1}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-500 ring-1 ring-white shadow-sm">
                            {cb.anh && !imageErrors[cb.id] ? (
                              <img
                                src={cb.anh}
                                alt={`Avatar ${cb.hoTen}`}
                                className="w-full h-full object-cover"
                                onError={() =>
                                  setImageErrors((prev) => ({
                                    ...prev,
                                    [cb.id]: true,
                                  }))
                                }
                              />
                            ) : (
                              getInitials(cb.hoTen)
                            )}
                          </div>
                          <span className="font-medium text-slate-900">
                            {cb.hoTen}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {cb.chucVu}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {cb.phongBan}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {cb.ngaySinh}
                      </td>
                      <td className="px-6 py-4 text-sm text-center">
                        <div className="flex items-center justify-center gap-3">
                          <Link
                            href={`/can-bo/${cb.id}`}
                            className="text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Xem
                          </Link>
                          <Link
                            href={`/can-bo/${cb.id}/edit`}
                            className="text-amber-600 hover:text-amber-700 font-medium"
                          >
                            Sửa
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(cb.id)}
                            disabled={deletingId === cb.id}
                            className="text-red-600 hover:text-red-700 font-medium disabled:opacity-50"
                          >
                            {deletingId === cb.id ? "Đang xóa..." : "Xóa"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ← Trước
            </button>

            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg transition-colors ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Sau →
            </button>
          </div>
        )}

        {!loading && filteredCanBos.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl mb-4">
              🔍
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              Không tìm thấy kết quả
            </h3>
            <p className="text-slate-600 mb-4">
              Không có cán bộ nào phù hợp với tiêu chí tìm kiếm
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterPhongBan("all");
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
