export default function IpCheckPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center px-6">
      <div className="max-w-lg w-full rounded-2xl border border-slate-200 bg-white shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
            ↯
          </div>
          <span className="text-xs font-semibold tracking-widest text-slate-400">
            IP CHECK
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">
          Xác thực IP trước khi đăng nhập
        </h1>
        <p className="text-slate-600 mb-6">
          Nhập IP của bạn để tiếp tục. Chỉ chấp nhận 127.0.0.1, ::1 hoặc
          192.168.19.1.
        </p>
        <form
          action="/api/ip-check"
          method="post"
          className="flex flex-col gap-4"
        >
          <input
            name="ip"
            placeholder="Ví dụ: 127.0.0.1"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Xác nhận IP
          </button>
        </form>
        <p className="text-xs text-slate-500 mt-4">
          Lưu ý: Hệ thống chỉ cho phép IP đã được cấp quyền.
        </p>
      </div>
    </div>
  );
}
