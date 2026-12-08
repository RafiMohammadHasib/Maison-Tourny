import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getUnifiedSpaces } from "@/lib/inventorySync";

export const dynamic = "force-dynamic";

export interface DynamicMediaAsset {
  name: string;
  path: string;
  category: "spaces" | "hero" | "shared" | "brand";
  folder: string;
  size: string;
  sizeBytes: number;
  dims: string;
  format: string;
  alt: string;
  linkedSpaces: string[];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function readImageDimensions(filePath: string, ext: string): string {
  try {
    const fd = fs.openSync(filePath, "r");
    const buffer = Buffer.alloc(64 * 1024);
    const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);
    fs.closeSync(fd);

    if (ext === ".png" && bytesRead >= 24 && buffer.toString("ascii", 1, 4) === "PNG") {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width > 0 && height > 0) return `${width}×${height}`;
    }

    if ((ext === ".jpg" || ext === ".jpeg") && bytesRead > 4) {
      let offset = 2;
      while (offset + 9 < bytesRead) {
        if (buffer[offset] !== 0xff) break;
        const marker = buffer[offset + 1];
        if (marker >= 0xc0 && marker <= 0xc3 && marker !== 0xc1 && offset + 8 < bytesRead) {
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          if (width > 0 && height > 0) return `${width}×${height}`;
        }
        const len = buffer.readUInt16BE(offset + 2);
        if (len < 2) break;
        offset += 2 + len;
      }
    }
  } catch {
    // Graceful fallback
  }
  return "HD Asset";
}

function humanizeFilename(name: string): string {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function scanDirectory(
  dirPath: string,
  webPrefix: string,
  category: DynamicMediaAsset["category"],
  folderLabel: string,
  usageMap: Map<string, string[]>
): DynamicMediaAsset[] {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results: DynamicMediaAsset[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".webp", ".avif"].includes(ext)) continue;

    const fullPath = path.join(dirPath, entry.name);
    const stat = fs.statSync(fullPath);
    const publicPath = `${webPrefix}/${entry.name}`;
    const linkedSpaces = usageMap.get(publicPath) || [];

    results.push({
      name: entry.name,
      path: publicPath,
      category,
      folder: folderLabel,
      size: formatBytes(stat.size),
      sizeBytes: stat.size,
      dims: readImageDimensions(fullPath, ext),
      format: ext.replace(".", "").toUpperCase(),
      alt: linkedSpaces[0] || `Maison Tourny — ${humanizeFilename(entry.name)}`,
      linkedSpaces
    });
  }

  return results;
}

export async function GET() {
  try {
    const spaces = getUnifiedSpaces();
    const usageMap = new Map<string, string[]>();

    for (const s of spaces) {
      if (s.image) {
        const list = usageMap.get(s.image) || [];
        list.push(s.name_en || s.name);
        usageMap.set(s.image, list);
      }
      if (Array.isArray(s.gallery)) {
        for (const g of s.gallery) {
          const list = usageMap.get(g) || [];
          list.push(s.name_en || s.name);
          usageMap.set(g, list);
        }
      }
    }

    const rootPublic = path.join(process.cwd(), "public", "images");
    const assets: DynamicMediaAsset[] = [
      ...scanDirectory(path.join(rootPublic, "tourny", "private-offices"), "/images/tourny/private-offices", "spaces", "Private Offices", usageMap),
      ...scanDirectory(path.join(rootPublic, "tourny", "open-spaces"), "/images/tourny/open-spaces", "spaces", "Open Space", usageMap),
      ...scanDirectory(path.join(rootPublic, "tourny", "meeting-rooms"), "/images/tourny/meeting-rooms", "spaces", "Meeting Rooms", usageMap),
      ...scanDirectory(path.join(rootPublic, "tourny", "uploads"), "/images/tourny/uploads", "spaces", "Custom Uploads", usageMap),
      ...scanDirectory(path.join(rootPublic, "tourny", "building"), "/images/tourny/building", "hero", "Building & Architecture", usageMap),
      ...scanDirectory(path.join(rootPublic, "tourny", "shared"), "/images/tourny/shared", "shared", "Shared Amenities", usageMap),
      ...scanDirectory(path.join(rootPublic, "brand"), "/images/brand", "brand", "Brand Assets", usageMap)
    ];

    return NextResponse.json({
      success: true,
      assets,
      total: assets.length,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error("Error scanning dynamic media library:", err);
    return NextResponse.json(
      { success: false, message: "Error scanning media library", assets: [] },
      { status: 500 }
    );
  }
}
