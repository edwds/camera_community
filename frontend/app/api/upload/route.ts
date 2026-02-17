import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { createUniqueFileName } from "@/lib/file-name";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, message: "file is required" }, { status: 400 });
  }

  const fileName = createUniqueFileName(file.name);
  const blob = await put(`gallery/${fileName}`, file, {
    access: "public",
    token: process.env.BLOB_READ_WRITE_TOKEN
  });

  return NextResponse.json({
    ok: true,
    data: {
      blobKey: blob.pathname,
      blobUrl: blob.url,
      uploadedFileName: fileName
    }
  });
}
