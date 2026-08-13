import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a file exists under /public for a given public URL path
 * (e.g. "/images/equipe/dra-patricia.jpg"). Lets sections reference photos
 * that haven't been delivered yet and pick them up automatically once the
 * file is dropped into place, without another code change.
 */
export function assetExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return false;
  }
}
