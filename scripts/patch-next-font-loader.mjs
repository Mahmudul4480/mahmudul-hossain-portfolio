/**
 * Next 14's Google font loader crashes when Google returns an extensionless
 * `/l/font?kit=` URL (`TypeError: Cannot read properties of null (reading '1')`).
 * That response is intermittent, so a clean Vercel build can fail even though a
 * local build of the same commit succeeded.
 *
 * This applies the webpack half of https://github.com/vercel/next.js/pull/100158
 * (shipped in Next 16.4.3) to the installed Next 14 compiler. It is a no-op when
 * the crash line is already gone.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const fontDir = path.dirname(require.resolve("next/dist/compiled/@next/font/dist/google/loader.js"));
const findPath = path.join(fontDir, "find-font-files-in-css.js");
const loaderPath = path.join(fontDir, "loader.js");

const patchedFinder = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findFontFilesInCss = void 0;
const formatToExtension = new Map([
    ["woff", "woff"],
    ["woff2", "woff2"],
    ["truetype", "ttf"],
    ["opentype", "otf"],
    ["embedded-opentype", "eot"],
]);
/**
 * Find all font files in the CSS response and determine which files should be preloaded.
 * In Google Fonts responses, the @font-face's subset is above it in a comment.
 * Walk through the CSS from top to bottom, keeping track of the current subset.
 */
function findFontFilesInCss(css, subsetsToPreload) {
    // Find font files to download
    const fontFiles = [];
    // Keep track of the current subset
    let currentSubset = "";
    for (const line of css.split("\\n")) {
        const subsetMatch = /\\/\\* (.+?) \\*\\//.exec(line);
        const newSubset = subsetMatch ? subsetMatch[1] : undefined;
        if (newSubset) {
            // Found new subset in a comment above the next @font-face declaration
            currentSubset = newSubset;
        }
        else {
            const urlMatch = /src: url\\((.+?)\\)/.exec(line);
            const googleFontFileUrl = urlMatch ? urlMatch[1] : undefined;
            if (googleFontFileUrl &&
                !fontFiles.some((foundFile) => foundFile.googleFontFileUrl === googleFontFileUrl)) {
                // Google can return extensionless /l/font?kit=... URLs. Prefer the
                // pathname extension, then the CSS format hint. The Chrome user agent
                // Next sends requests WOFF2, so use that when neither says otherwise.
                const pathname = googleFontFileUrl.split(/[?#]/, 1)[0];
                const formatMatch = /format\\(['"](.+?)['"]\\)/.exec(line);
                const format = formatMatch ? formatMatch[1] : undefined;
                const extMatch = /\\.(woff|woff2|eot|ttf|otf)$/.exec(pathname);
                const ext = (extMatch && extMatch[1]) || formatToExtension.get(format || "") || "woff2";
                fontFiles.push({
                    googleFontFileUrl,
                    preloadFontFile: !!(subsetsToPreload == null ? undefined : subsetsToPreload.includes(currentSubset)),
                    ext,
                });
            }
        }
    }
    return fontFiles;
}
exports.findFontFilesInCss = findFontFilesInCss;
`;

function patchLoader(source) {
  const crash = /[ \t]*const ext = \/\\\.\(woff\|woff2\|eot\|ttf\|otf\)\$\/\.exec\(googleFontFileUrl\)\[1\];\r?\n/;
  if (!crash.test(source)) {
    if (source.includes("preloadFontFile, ext")) return source;
    throw new Error(
      "next/font Google loader layout changed. Update scripts/patch-next-font-loader.mjs before building.",
    );
  }
  const destructured = source.replace(
    "fontFiles.map(async ({ googleFontFileUrl, preloadFontFile }) => {",
    "fontFiles.map(async ({ googleFontFileUrl, preloadFontFile, ext }) => {",
  );
  if (destructured === source) {
    throw new Error("Could not pass the font file extension through the Google font loader.");
  }
  return destructured.replace(crash, "");
}

const finderSource = fs.readFileSync(findPath, "utf8");
if (!finderSource.includes("formatToExtension")) {
  fs.writeFileSync(findPath, patchedFinder);
}
fs.writeFileSync(loaderPath, patchLoader(fs.readFileSync(loaderPath, "utf8")));

const { findFontFilesInCss } = require(findPath);
const extensionless = findFontFilesInCss(
  "/* bengali */\nsrc: url(https://fonts.gstatic.com/l/font?kit=abc&skey=def&v=v31) format('woff2');\n",
  ["bengali"],
);
const usual = findFontFilesInCss(
  "/* latin */\nsrc: url(https://fonts.gstatic.com/s/inter/v20/a.woff2) format('woff2');\n",
  ["latin"],
);
if (extensionless[0]?.ext !== "woff2" || extensionless[0]?.preloadFontFile !== true) {
  throw new Error("Extensionless Google font URL was not treated as woff2.");
}
if (usual[0]?.ext !== "woff2") {
  throw new Error("A normal .woff2 Google font URL no longer resolves.");
}
if (fs.readFileSync(loaderPath, "utf8").includes(".exec(googleFontFileUrl)[1]")) {
  throw new Error("The crashing font extension parse is still in the Next font loader.");
}
