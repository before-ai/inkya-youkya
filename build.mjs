#!/usr/bin/env node
// index.html(正本・公開版の問い)から GitHub Pages 用の docs/index.html を書き出す。
// private/secret-friends.txt があれば、裏の1問をそれに差し替えた仲間内版 private/friends.html(アーティファクト用)も書き出す。
// private/ は .gitignore 済み。個人名は公開リポジトリに入れない。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const URL_ = "https://before-ai.github.io/inkya-youkya/";
const DESC = "全11問・約1分。針が振れて陽キャ度が出る遊びの診断。ひとつだけ、答えると即アウトの質問がある。";
const src = readFileSync(join(here, "index.html"), "utf8");
const META = '<meta name="claude:viewport-fit-sides" content="cover">\n';
if (!src.includes(META) || !src.includes("/*SECRET*/")) throw new Error("index.html の形が想定とちがいます");

const pub = src.replace(META, "")
  .replace('content="width=device-width, initial-scale=1"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')
  .replace("<title>", `<meta name="description" content="${DESC}">
<meta property="og:title" content="陰キャ陽キャ診断">
<meta property="og:description" content="${DESC}">
<meta property="og:type" content="website">
<meta property="og:url" content="${URL_}">
<meta name="twitter:card" content="summary">
<title>`);

const friendsPath = join(here, "private", "secret-friends.txt");
if (existsSync(friendsPath)) {
  const block = readFileSync(friendsPath, "utf8").trim();
  const q = block.match(/q: "([^"]+)"/)?.[1];
  if (!q || !block.startsWith("/*SECRET*/")) throw new Error("secret-friends.txt の形が想定とちがいます");
  if (pub.includes(q)) throw new Error("公開版に仲間内の問いが入っています");
  const a = src.indexOf("/*SECRET*/"), b = src.indexOf("/*/SECRET*/") + "/*/SECRET*/".length;
  writeFileSync(join(here, "private", "friends.html"), src.slice(0, a) + block + src.slice(b));
  console.log("private/friends.html(仲間内版)を書き出しました");
}
mkdirSync(join(here, "docs"), { recursive: true });
writeFileSync(join(here, "docs", "index.html"), pub);
console.log("docs/index.html を書き出しました");
