import Link from "next/link";

export default function IpBlockedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full rounded-2xl border border-slate-200 bg-white shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="h-12 w-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-2xl">
            !
          </div>
          <span className="text-xs font-semibold tracking-widest text-slate-400">
            ACCESS BLOCKED
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">
          Truy cập bị từ chối
        </h1>
        <p className="text-slate-600 mb-6">
          IP của bạn không nằm trong danh sách được phép. Vui lòng liên hệ quản
          trị viên hoặc truy cập từ mạng nội bộ.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/ip-check"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Quay lại nhập IP
          </Link>
          <a
            href="mailto:admin@example.com"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Liên hệ quản trị
          </a>
        </div>
      </div>
    </div>
  );
}
