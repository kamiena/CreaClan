/* ==========================================================================
   イベント用のグッズ一覧（メニュー表）  →  https://creaclan.kamiena.com/menu/

   ▼ 会場のお客さんがスマホで見るページです。上から順に表示されます。
   ▼ 商品を足すときは { … } を1つ足してください。
     name     … 商品名
     variants … 種類やサイズ（あれば。小さな札で表示）
     price    … 値段（数字だけ。1000 → 「1,000円」と表示）
     each     … true にすると値段の前に「各」が付きます（種類ごとの値段のとき）
     image    … 画像（assets/img/goods/ など）。まだない商品は書かない → 「画像準備中」と表示
     note     … 画像の右下に出す小さな補足（例「画像はメイナ」）
     badges   … 画像の左上に出すラベル（例 ["限定", "NEW"]。「NEW」は黄色、それ以外は赤）
     priceNote … 値段の上に出す一言（いまは使っていません）
   ▼ 種類の一部だけ売り切れのときは、その種類を { name: "メイナ", hidden: true } にすると表示されません。
   ▼ 一時的に出したくない商品は hidden: true にすると表示されません（売り切れ・確認中など）。
   ▼ 在庫数は載せません。
   ========================================================================== */

window.CC_MENU = [
  {
    name: "メイナのぬいぐるみ",
    price: 6000,
    image: "assets/img/goods/plush.webp",
    badges: ["限定", "NEW"],
  },
  {
    name: "ちびキャラ アクスタ",
    variants: ["クレア", "メイナ", "クマチ"],
    price: 1000,
    each: true,
    image: "assets/img/goods/chibi-acsta.webp",
    badges: ["NEW"],
  },
  {
    name: "クレア アクリルスタンド",
    price: 1500,
    image: "assets/img/goods/crea-acsta-photo.webp",
    badges: ["NEW"],
  },
  {
    name: "クレア ミニアクキー",
    price: 300,
    image: "assets/img/goods/crea-mini-akey.webp",
  },
  {
    name: "ひょっこり♪ キャラ缶バッチ",
    variants: ["クレア", { name: "メイナ", hidden: true }], // メイナは売り切れ（入荷したら hidden を消す）
    price: 300,
    each: true,
    image: "assets/img/goods/badge-crea.webp", // メイナの画像は assets/img/goods/badge.webp（入荷して種類が2つに戻ったら note: "画像はクレア" を付ける）
  },
  {
    name: "クレア ホログラム缶バッチ",
    price: 400,
    image: "assets/img/goods/holo-badge.webp",
  },
  {
    name: "ゲーム機アクキー",
    variants: [{ name: "ガーデンハント", hidden: true }, "走れ！クレアちゃん", "ぶんまわしヒーロー"], // ガーデンハントは売り切れ（入荷したら hidden を消す）
    price: 700,
    each: true,
    image: "assets/img/goods/keychain-crearun.webp", // 2025年11月のイベント会場の写真から切り出し（ガーデンハントの画像は assets/img/goods/keychain.webp）
    note: "画像は走れ！クレアちゃん",
  },
  {
    name: "ステッカー",
    variants: ["ちんあなご", "ニシキアナゴ"],
    price: 300,
    each: true,
    image: "assets/img/goods/sticker.webp",
  },
  {
    name: "メイナ 3Dプリンター フィギュア",
    variants: ["中サイズ（7cm）"],
    price: 5500,
    image: "assets/img/goods/figure.webp", // 小サイズと同じ見た目（カミエナさんに確認済み）
    badges: ["限定"],
  },

  // ▼ 確認中のため、いまは表示していない商品（hidden を消すと表示されます）
  { name: "メイナ 3Dプリンター フィギュア", variants: ["小サイズ（5cm）"], price: 2500, image: "assets/img/goods/figure.webp", hidden: true },
  { name: "『ガーデンハント』パッケージ版", price: 500, hidden: true },
];
