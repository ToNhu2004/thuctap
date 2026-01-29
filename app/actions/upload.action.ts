"use server";

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

const UPLOAD_DIR = join(process.cwd(), "public/uploads");
const IMAGE_DIR = join(UPLOAD_DIR, "images");
const PDF_DIR = join(UPLOAD_DIR, "pdfs");

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_PDF_SIZE = 2 * 1024 * 1024; // 2MB

export async function uploadFile(
  formData: FormData,
  type: "image" | "pdf",
  canBoId: string
) {
  try {
    const file = formData.get("file") as File;

    if (!file) {
      return { success: false, message: "Chưa chọn file" };
    }

    const maxSize = type === "image" ? MAX_IMAGE_SIZE : MAX_PDF_SIZE;
    if (file.size > maxSize) {
      return {
        success: false,
        message:
          type === "image"
            ? "Ảnh không hợp lệ, quá 2 MB"
            : "PDF không hợp lệ, quá 2 MB",
      };
    }

    if (type === "image") {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        return {
          success: false,
          message: "Ảnh không hợp lệ, chỉ chấp nhận JPG/PNG",
        };
      }
    } else if (type === "pdf") {
      if (file.type !== "application/pdf") {
        return {
          success: false,
          message: "PDF không hợp lệ, chỉ chấp nhận file PDF",
        };
      }
    }

    const targetDir = type === "image" ? IMAGE_DIR : PDF_DIR;
    if (!existsSync(targetDir)) {
      await mkdir(targetDir, { recursive: true });
    }

    const buffer = await file.arrayBuffer();
    const ext =
      type === "image" ? (file.type === "image/png" ? "png" : "jpg") : "pdf";
    const timestamp = Date.now();
    const filename = `${canBoId}-${type}-${timestamp}.${ext}`;
    const filepath = join(targetDir, filename);

    await writeFile(filepath, Buffer.from(buffer));

    const publicUrl = `/uploads/${
      type === "image" ? "images" : "pdfs"
    }/${filename}`;

    return {
      success: true,
      message: `Tải ${type === "image" ? "ảnh" : "tài liệu"} thành công!`,
      filename,
      url: publicUrl,
    };
  } catch (error) {
    return {
      success: false,
      message:
        "Lỗi khi tải file lên: " +
        (error instanceof Error ? error.message : "Unknown error"),
    };
  }
}
