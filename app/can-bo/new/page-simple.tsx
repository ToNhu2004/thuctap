"use client";

import { themCanBo } from "@/app/actions/canBo.action";
import { useState } from "react";

export default function NewCanBoPage() {
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(formData: FormData) {
    const result = await themCanBo(formData);
    if (result && !result.success && result.errors) {
      setErrors(result.errors);
    }
  }

  return (
    <div>
      <h1>Thêm cán bộ mới</h1>
      <form action={handleSubmit}>
        <div>
          <label>Tên:</label>
          <input name="ten" required />
          {errors.ten && <p>{errors.ten[0]}</p>}
        </div>
        <div>
          <label>Ngày sinh:</label>
          <input name="ngaySinh" type="date" required />
          {errors.ngaySinh && <p>{errors.ngaySinh[0]}</p>}
        </div>
        <div>
          <label>Chức vụ:</label>
          <input name="chucVu" required />
          {errors.chucVu && <p>{errors.chucVu[0]}</p>}
        </div>
        <div>
          <label>Phòng ban:</label>
          <input name="phongBan" required />
          {errors.phongBan && <p>{errors.phongBan[0]}</p>}
        </div>
        <div>
          <label>Ảnh:</label>
          <input name="image" type="file" accept="image/*" />
        </div>
        <div>
          <label>PDF:</label>
          <input name="pdf" type="file" accept=".pdf" />
        </div>
        <button type="submit">Lưu</button>
      </form>
    </div>
  );
}