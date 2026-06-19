import { NextResponse } from "next/server"
import { join } from "path"

import { promises as fs } from "fs"

const files: Record<string, string> = {
  exe: "quranbuddy_0.1.0_x64-setup.exe",
  msi: "quranbuddy_0.1.0_x64_en-US.msi",
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const format = searchParams.get("format")

  if (!format || !(format in files)) {
    return new NextResponse("Invalid format. Use ?format=exe or ?format=msi", { status: 400 })
  }

  const filename = files[format]
  const filePath = join(process.cwd(), "public", filename)

  try {
    const fileBuffer = await fs.readFile(filePath)

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename=${filename}`,
        "Content-Length": fileBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error(error)
    return new NextResponse("File not found", { status: 404 })
  }
}
