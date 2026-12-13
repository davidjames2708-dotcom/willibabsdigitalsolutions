import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";

const MAX_FILE_SIZE = 25 * 1024 * 1024;

export async function POST(request) {
  try {
    const body = await request.json();
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        maximumSizeInBytes: MAX_FILE_SIZE,
        addRandomSuffix: true
      })
    });
    return NextResponse.json(jsonResponse);
  } catch {
    return NextResponse.json({ error: "Document upload failed. Please try again." }, { status: 400 });
  }
}
