import { NextRequest, NextResponse } from "next/server";
import { diagnose } from "@/lib/diagnose";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Field 'image' (file) is required" },
        { status: 400 },
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Uploaded file must be an image" },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image too large (max 8 MB)" },
        { status: 400 },
      );
    }

    const buffer = new Uint8Array(await file.arrayBuffer());
    const result = await diagnose(buffer, file.type);

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("[/api/diagnose] error", err);
    return NextResponse.json(
      { error: "Internal error during diagnosis" },
      { status: 500 },
    );
  }
}
