import { NextRequest, NextResponse } from "next/server";

const ALLOWED_PREFIXES = ["/uploads/"];

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  const filename = req.nextUrl.searchParams.get("filename") ?? "download";

  if (!url) {
    return NextResponse.json({ error: "Missing url param" }, { status: 400 });
  }

  if (!url.startsWith("/")) {
    return NextResponse.json({ error: "External URLs are not allowed" }, { status: 403 });
  }

  const allowed = ALLOWED_PREFIXES.some((prefix) => url.startsWith(prefix));
  if (!allowed) {
    return NextResponse.json({ error: "Path not allowed" }, { status: 403 });
  }

  const absoluteUrl = `${req.nextUrl.origin}${url}`;

  try {
    const upstream = await fetch(absoluteUrl);
    if (!upstream.ok) {
      return NextResponse.json({ error: "Failed to fetch file" }, { status: 502 });
    }

    const buffer = await upstream.arrayBuffer();
    const contentType =
      upstream.headers.get("content-type") ?? "application/octet-stream";

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": buffer.byteLength.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Download failed" }, { status: 500 });
  }
}
