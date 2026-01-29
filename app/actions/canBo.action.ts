"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { canBoSchema } from "@/app/lib/schema";

const UPLOAD_DIR = join(process.cwd(), "public/uploads");
const IMAGE_DIR = join(UPLOAD_DIR, "images");
const PDF_DIR = join(UPLOAD_DIR, "pdfs");

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_PDF_SIZE = 2 * 1024 * 1024; // 2MB

export async function themCanBo(formData: FormData) {
  try {
    console.log("Form submitted");

    // Extract data from form
    const ten = formData.get("ten")?.toString().trim() ?? "";
    const ngaySinh = formData.get("ngaySinh")?.toString().trim() ?? "";
    const chucVu = formData.get("chucVu")?.toString().trim() ?? "";
    const phongBan = formData.get("phongBan")?.toString().trim() ?? "";
    const imageFile = formData.get("image") as File | null;
    const pdfFile = formData.get("pdf") as File | null;

    console.log("Form data:", { ten, ngaySinh, chucVu, phongBan });
    console.log("Files:", {
      image: imageFile ? `${imageFile.name} (${imageFile.size} bytes)` : "none",
      pdf: pdfFile ? `${pdfFile.name} (${pdfFile.size} bytes)` : "none",
    });

    // Validate data from form
    const data = {
      ten,
      ngaySinh,
      chucVu,
      phongBan,
    };

    const result = canBoSchema.safeParse(data);

    if (!result.success) {
      console.log("Validation errors:", result.error.flatten().fieldErrors);
      return {
        success: false,
        errors: result.error.flatten().fieldErrors,
      };
    }

    console.log("Valid form data");

    let imageUrl = "";
    let pdfUrl = "";

    // Create upload folders if they don't exist
    if (!existsSync(IMAGE_DIR)) {
      await mkdir(IMAGE_DIR, { recursive: true });
      console.log("Created image directory");
    }
    if (!existsSync(PDF_DIR)) {
      await mkdir(PDF_DIR, { recursive: true });
      console.log("Created PDF directory");
    }

    // Upload and save image
    if (imageFile && imageFile.size > 0) {
      console.log(
        `Processing image: ${imageFile.name}, Size: ${imageFile.size}`
      );

      // CHECK SIZE
      if (imageFile.size > MAX_IMAGE_SIZE) {
        console.error(`Image too large: ${imageFile.size} > ${MAX_IMAGE_SIZE}`);
        return {
          success: false,
          message: "Ảnh không hợp lệ, quá 2 MB",
        };
      }

      // CHECK TYPE
      if (!["image/jpeg", "image/png"].includes(imageFile.type)) {
        console.error(`Invalid image type: ${imageFile.type}`);
        return {
          success: false,
          message: "Ảnh không hợp lệ, chỉ chấp nhận JPG/PNG",
        };
      }

      // Save file
      const imageBuffer = await imageFile.arrayBuffer();
      const imageExt = imageFile.type === "image/png" ? "png" : "jpg";
      const timestamp = Date.now();
      const imageFilename = `${timestamp}-${ten.replace(
        /\s+/g,
        "_"
      )}.${imageExt}`;
      const imagePath = join(IMAGE_DIR, imageFilename);

      await writeFile(imagePath, Buffer.from(imageBuffer));
      imageUrl = `/uploads/images/${imageFilename}`;
      console.log(`Image saved: ${imagePath}`);
      console.log(`Image URL: ${imageUrl}`);
    }

    // Upload and save PDF
    if (pdfFile && pdfFile.size > 0) {
      console.log(`Processing PDF: ${pdfFile.name}, Size: ${pdfFile.size}`);

      // CHECK SIZE
      if (pdfFile.size > MAX_PDF_SIZE) {
        console.error(`PDF too large: ${pdfFile.size} > ${MAX_PDF_SIZE}`);
        return {
          success: false,
          message: "PDF không hợp lệ, quá 2 MB",
        };
      }

      // CHECK TYPE
      if (pdfFile.type !== "application/pdf") {
        console.error(`Invalid PDF type: ${pdfFile.type}`);
        return {
          success: false,
          message: "PDF không hợp lệ, chỉ chấp nhận file PDF",
        };
      }

      // Save file
      const pdfBuffer = await pdfFile.arrayBuffer();
      const timestamp = Date.now();
      const pdfFilename = `${timestamp}-${ten.replace(/\s+/g, "_")}.pdf`;
      const pdfPath = join(PDF_DIR, pdfFilename);

      await writeFile(pdfPath, Buffer.from(pdfBuffer));
      pdfUrl = `/uploads/pdfs/${pdfFilename}`;
      console.log(`PDF saved: ${pdfPath}`);
      console.log(`PDF URL: ${pdfUrl}`);
    }

    // Save data to API
    const canBoData = {
      hoTen: result.data.ten,
      ngaySinh: result.data.ngaySinh,
      chucVu: result.data.chucVu,
      phongBan: result.data.phongBan,
      anh: imageUrl || null,
      hoSo: pdfUrl || null,
    };

    console.log("Saving to API:", canBoData);

    const saveRes = await fetch(
      "https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(canBoData),
      }
    );

    if (!saveRes.ok) {
      console.error("API save failed:", saveRes.status);
      return {
        success: false,
        message: `API Error: ${saveRes.status}`,
      };
    }

    const savedData = await saveRes.json();
    console.log("Saved to API successfully:", savedData);

    // Revalidate and redirect
    revalidatePath("/can-bo");
    redirect("/can-bo");
  } catch (error) {
    console.error("Unexpected error:", error);
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      message: `Error processing: ${errorMsg}`,
    };
  }
}

export async function capNhatCanBo(formData: FormData) {
  try {
    const id = formData.get("id")?.toString().trim() ?? "";
    const ten = formData.get("ten")?.toString().trim() ?? "";
    const ngaySinh = formData.get("ngaySinh")?.toString().trim() ?? "";
    const chucVu = formData.get("chucVu")?.toString().trim() ?? "";
    const phongBan = formData.get("phongBan")?.toString().trim() ?? "";
    const imageFile = formData.get("image") as File | null;
    const pdfFile = formData.get("pdf") as File | null;
    const existingAnh = formData.get("existingAnh")?.toString().trim() ?? "";
    const existingHoSo = formData.get("existingHoSo")?.toString().trim() ?? "";

    if (!id) {
      return {
        success: false,
        message: "Missing employee ID",
      };
    }

    const data = {
      ten,
      ngaySinh,
      chucVu,
      phongBan,
    };

    const result = canBoSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        errors: result.error.flatten().fieldErrors,
      };
    }

    let imageUrl = existingAnh || "";
    let pdfUrl = existingHoSo || "";

    if (!existsSync(IMAGE_DIR)) {
      await mkdir(IMAGE_DIR, { recursive: true });
    }
    if (!existsSync(PDF_DIR)) {
      await mkdir(PDF_DIR, { recursive: true });
    }

    if (imageFile && imageFile.size > 0) {
      if (imageFile.size > MAX_IMAGE_SIZE) {
        return {
          success: false,
          message: "Ảnh không hợp lệ, quá 2 MB",
        };
      }

      if (!["image/jpeg", "image/png"].includes(imageFile.type)) {
        return {
          success: false,
          message: "Ảnh không hợp lệ, chỉ chấp nhận JPG/PNG",
        };
      }

      const imageBuffer = await imageFile.arrayBuffer();
      const imageExt = imageFile.type === "image/png" ? "png" : "jpg";
      const timestamp = Date.now();
      const imageFilename = `${timestamp}-${ten.replace(
        /\s+/g,
        "_"
      )}.${imageExt}`;
      const imagePath = join(IMAGE_DIR, imageFilename);

      await writeFile(imagePath, Buffer.from(imageBuffer));
      imageUrl = `/uploads/images/${imageFilename}`;
    }

    if (pdfFile && pdfFile.size > 0) {
      if (pdfFile.size > MAX_PDF_SIZE) {
        return {
          success: false,
          message: "PDF không hợp lệ, quá 2 MB",
        };
      }

      if (pdfFile.type !== "application/pdf") {
        return {
          success: false,
          message: "PDF không hợp lệ, chỉ chấp nhận file PDF",
        };
      }

      const pdfBuffer = await pdfFile.arrayBuffer();
      const timestamp = Date.now();
      const pdfFilename = `${timestamp}-${ten.replace(/\s+/g, "_")}.pdf`;
      const pdfPath = join(PDF_DIR, pdfFilename);

      await writeFile(pdfPath, Buffer.from(pdfBuffer));
      pdfUrl = `/uploads/pdfs/${pdfFilename}`;
    }

    const canBoData = {
      id,
      hoTen: result.data.ten,
      ngaySinh: result.data.ngaySinh,
      chucVu: result.data.chucVu,
      phongBan: result.data.phongBan,
      anh: imageUrl || null,
      hoSo: pdfUrl || null,
    };

    const saveRes = await fetch(
      `https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(canBoData),
      }
    );

    if (!saveRes.ok) {
      return {
        success: false,
        message: `API Error: ${saveRes.status}`,
      };
    }

    revalidatePath("/can-bo");
    revalidatePath(`/can-bo/${id}`);
    redirect(`/can-bo/${id}`);
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      message: `Error processing: ${errorMsg}`,
    };
  }
}
