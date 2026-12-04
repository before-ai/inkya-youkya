#!/usr/bin/env node
// index.html(正本・AI の問い)から GitHub Pages 用のページを書き出す。
//   docs/index.html       … AI の版(裏の1問「きょう一番話した相手はAI?」)
//   docs/yuto/index.html  … 名前の版(裏の1問を variants/yuto.txt に差し替え。本人了承済み 2026-12-04)
//   private/friends.html  … 名前の版のアーティファクト用(OG なし。private/ は git に入れない)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const BASE = "https://before-ai.github.io/inkya-youkya/";
const src = readFileSync(join(here, "index.html"), "utf8");
const META = '<meta name="claude:viewport-fit-sides" content="cover">\n';
if (!src.includes(META) || !src.includes("/*SECRET*/")) throw new Error("index.html の形が想定とちがいます");

function swapSecret(html, block) {
  const a = html.indexOf("/*SECRET*/"), b = html.indexOf("/*/SECRET*/") + "/*/SECRET*/".length;
  return html.slice(0, a) + block.trim() + html.slice(b);
}
function forPages(html, url, desc) {
  return html.replace(META, "")
    .replace('content="width=device-width, initial-scale=1"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')
    .replace("<title>", `<meta name="description" content="${desc}">
<meta property="og:title" content="陰キャ陽キャ診断">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<title>`);
}
function write(rel, html) {
  mkdirSync(dirname(join(here, rel)), { recursive: true });
  writeFileSync(join(here, rel), html);
  console.log(rel + " を書き出しました");
}

const DESC = "全11問・約1分。針が振れて陽キャ度が出る遊びの診断。ひとつだけ、答えると即アウトの質問がある。";
const yuto = readFileSync(join(here, "variants", "yuto.txt"), "utf8");
const yutoQ = yuto.match(/q: "([^"]+)"/)?.[1];
if (!yutoQ || !yuto.trim().startsWith("/*SECRET*/")) throw new Error("variants/yuto.txt の形が想定とちがいます");
if (src.includes(yutoQ)) throw new Error("AI の版に名前の問いが入っています");
const yutoSrc = swapSecret(src, yuto);

write("docs/index.html", forPages(src, BASE, DESC));
write("docs/yuto/index.html", forPages(yutoSrc, BASE + "yuto/", DESC));
write("private/friends.html", yutoSrc);
