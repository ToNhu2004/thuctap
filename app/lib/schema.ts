import { z } from "zod";

export const canBoSchema = z.object({
  ten: z.string().min(3, "Tên phải có ít nhất 3 ký tự"),

  ngaySinh: z.string().refine((value) => !isNaN(Date.parse(value)), {
    message: "Ngày sinh không hợp lệ",
  }),

  chucVu: z.string().min(2, "Chức vụ không được để trống"),

  phongBan: z.string().min(2, "Phòng ban không được để trống"),
});
