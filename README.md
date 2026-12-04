# 陰キャ陽キャ診断

11問に答えると針が振れて、陽キャ度(%)と8種類のタイプが出る遊びの診断。

- 公開先: https://before-ai.github.io/inkya-youkya/ (GitHub Pages、main の docs/ を配信。`node build.mjs` で index.html から docs/ を作る)
- アーティファクト版: https://claude.ai/artifact/AwLsdBhwMQr625j9EnamPw (非公開リンク)
- 確認用: `inkya-youkya`(ポート 8900)
- 裏モーション: Q5 に「はい」で、残りの質問を飛ばして陰キャ確定。文面は愛のあるいじりにとどめる
  - AI の版 https://before-ai.github.io/inkya-youkya/ : 「きょう、いちばん長く会話した相手は AI ですか?」(index.html の問い)
  - 名前の版 https://before-ai.github.io/inkya-youkya/yuto/ : 「あなたの名前は『遠藤ゆうと』ですか?」(variants/yuto.txt。本人了承済み 2026-12-04)
  - `node build.mjs` で docs/index.html・docs/yuto/index.html・private/friends.html(アーティファクト用)を書き出す
- データ源: なし。質問・点数・タイプの文はすべて作り話(心理学の根拠なし、と画面に明記)
- 載せないもの: 見た目・性別・国籍をいじる文言、根拠のない出現率などの数字
- 記録: 前回の結果だけを端末内(localStorage)に保存。送信なし
- 音: Web Audio の合成音。右上で切れる
