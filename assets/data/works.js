/* ==========================================================================
   クレアクランの作品

   ▼ 新しい作品を追加するときは、下の CC_WORKS に { … } を1つ足してください。
     トップページの「WORKS」に自動で表示されます（カードを押すと、その作品の公式サイト site が開きます）。
     並び順は、この配列の順番のままです（リリースした順。新しい作品は下に足す）。

   ▼ secret: true にすると、作品名や情報をふせた「？？？」のカードになります（公式サイトのボタンも出ません）。
   ▼ status（状態）の種類
     "onsale"（好評配信中） / "free"（無料配信中） / "dev"（開発中）
   ▼ color（カードの色）
     "orange" / "pink" / "sky" / "mint" / "yellow"
   ▼ 画像は assets/img/works/<作品のid>/ に入れてください。
     まだ画像がない作品は image を書かなければ、ロゴの積み木の絵が代わりに出ます。
   ▼ imageNote を書くと、画像のすぐ下に「※〜」の注記が出ます（作品カードと、ニュースの中の作品カードの両方）。
     開発中の画像を使うときは imageNote: "開発中の画像です" を付けてください。
   ▼ 公式サイトがまだない開発中の作品は site を書かなくてOK（カードはリンクなしになります）。
   ========================================================================== */

window.CC_WORKS = [
  {
    id: "crea-run",
    title: "走れ！クレアちゃん",
    titleEn: "Crea Run!",
    status: "free",
    statusLabel: "無料配信中",
    color: "pink",
    badge: "36,000DL突破！",
    genre: "ラン＆ジャンプ＆クラフトのアクションゲーム",
    catch: "走って、飛んで、積み木を集めて… 集めた積み木とレシピを使って、乗り物をクラフト！",
    description: "乗り物に乗っている間は獲得スコアがUPして、敵も障害物も倒せるように…！ たくさんクラフトして、ステージを駆け抜け、一気にスコアを稼ごう！ クレアクランの1作品目です。",
    image: "assets/img/works/crea-run/kv.webp",
    imageAlt: "『走れ！クレアちゃん』キービジュアル。積み木のロケットにまたがるクレアちゃん",
    logo: "assets/img/works/crea-run/logo.webp",
    site: "https://crearun.kamiena.com/",
    tags: ["積み木クラフト"],
    specs: [
      ["ジャンル", "ラン＆ジャンプ＆クラフトのアクションゲーム"],
      ["プラットフォーム", "Steam（Windows）"],
      ["配信日", "2023年8月22日（Steam版）"],
      ["価格", "無料"],
      ["プレイ人数", "1人"],
      ["対応言語", "日本語"],
      ["開発・販売", "クレアクラン（CREA CLAN）／カミエナ"],
    ],
    note: "スマートフォン版（App Store／Google Play）は現在公開停止中です。",
    links: [
      { type: "steam", label: "Steamストア", url: "https://store.steampowered.com/app/2547610/" },
      { type: "youtube", label: "紹介映像", url: "https://youtu.be/AwsuFbgcJMI" },
    ],
    screenshots: [
      "assets/img/works/crea-run/ss-1.webp",
      "assets/img/works/crea-run/ss-2.webp",
      "assets/img/works/crea-run/ss-3.webp",
    ],
  },

  {
    id: "garden-hunt",
    title: "ガーデンハント",
    titleEn: "Garden Hunt",
    status: "onsale",
    statusLabel: "好評配信中",
    color: "mint",
    genre: "ドットイート風ヌメヌメ3Dアクションゲーム",
    catch: "曲がり角には気を付けて… ナメツムリが庭園迷路を駆け回り、エネミーから逃げつつ、スライムを集める！",
    description: "ナメツムリの少女「メイナ」を操作して、生垣や壁に囲まれた庭園迷路を駆け回り、スライムを捕まえるアクションゲーム。自分や敵、スライムが通ったあとに残る「ヌメリ道」が攻略のカギ！ ストーリーは、マンガ演出＋フルボイスで展開します。",
    image: "assets/img/works/garden-hunt/kv.webp",
    imageAlt: "『ガーデンハント』キービジュアル。黄色いコートを着たナメツムリの少女メイナと、青いスライム、紫のスライム",
    logo: "assets/img/works/garden-hunt/logo.webp",
    site: "https://gardenhunt.kamiena.com/",
    tags: ["9言語対応", "日本語フルボイス"],
    specs: [
      ["ジャンル", "ドットイート風ヌメヌメ3Dアクションゲーム"],
      ["プラットフォーム", "Steam（PC）"],
      ["配信日", "2026年1月16日"],
      ["価格", "500円（税込）"],
      ["プレイ人数", "1人"],
      ["対応言語", "日本語／英語／フランス語／イタリア語／ドイツ語／スペイン語／中国語（簡体字）／中国語（繁体字）／韓国語（日本語：フル音声＋字幕、その他8言語：字幕対応）"],
      ["キャスト", "メイナ役：柊 優花 様／オババ役：森沢 芙美 様"],
      ["漫画", "炒芽もやし 様"],
      ["開発／パブリッシュ", "クレアクラン（代表：カミエナ）"],
    ],
    links: [
      { type: "steam", label: "Steamストア", url: "https://store.steampowered.com/app/3820430/" },
      { type: "youtube", label: "ゲーム概要紹介PV", url: "https://youtu.be/88wuNyMprWA" },
      { type: "youtube", label: "ボイスコミック 第1話", url: "https://youtu.be/dxDVt_R9KJ8" },
    ],
    screenshots: [
      "assets/img/works/garden-hunt/ss-1.webp",
      "assets/img/works/garden-hunt/ss-3.webp",
      "assets/img/works/garden-hunt/ss-4.webp",
    ],
  },

  {
    id: "traps",
    title: "トラップス",
    titleEn: "Traps",
    status: "dev",
    statusLabel: "開発中",
    color: "orange",
    genre: "カードタイプの2人対戦ゲーム（アナログゲーム）",
    catch: "いたずら好きな「クマチ」から村を守れ！ トラップ（罠）を活用して、相手の村にクマチを押し込む！",
    description: "アナログゲーム初心者でも、相手の裏を読み合う心理戦で盛り上がれる、カードタイプの2人対戦ゲーム。自分のターンにやることは「うごかす」と「しかける」の2つだけ。簡単ルール！ でも奥深い！！",
    image: "assets/img/works/traps/kv.webp",
    imageAlt: "『トラップス』キービジュアル。クマの着ぐるみを着たクマチと、ハチミツのツボ",
    logo: "assets/img/works/traps/logo.webp",
    site: "https://traps.kamiena.com/",
    tags: ["アナログゲーム", "心理戦"],
    specs: [
      ["ジャンル", "カードゲーム（アナログゲーム）"],
      ["プレイ人数", "2人"],
      ["発売時期", "未定"],
      ["価格", "未定"],
      ["開発・販売", "クレアクラン"],
    ],
    note: "発売時期・価格は決まりしだいお知らせします。続報をお楽しみに！",
    links: [],
    screenshots: [
      "assets/img/works/traps/card-plus1.webp",
      "assets/img/works/traps/card-plus2.webp",
      "assets/img/works/traps/card-plus4.webp",
      "assets/img/works/traps/card-minus1.webp",
      "assets/img/works/traps/card-minus2.webp",
    ],
    screenshotsSquare: true,
  },

  {
    id: "garden-dash",
    title: "ガーデンダッシュ",
    titleEn: "Garden Dash",
    status: "dev",
    statusLabel: "開発中",
    color: "yellow",
    site: "https://gardendash.kamiena.com/",
    genre: "『ガーデンハント』続編の、ヌメヌメ × レースアクション",
    catch: "お祭りのレース大会が開幕！ 8人で走って、いちばん早くゴールした人の勝ち！ ヌメリ道で加速したり、捕まえたスライムをカバンごと投げて相手をクラッシュさせたり…！",
    description: "『ガーデンハント』の続編。ロリディウムの騒ぎが解決したナメツムリの村のお祭りで、8人で走るレースが始まります。いちばん早くゴールした人の勝ち！ ぬめぬめシステムは健在で、誰かが走ったあとを通ると、ぬめりゲージが回復したり、速く進めたりします。新要素として、捕まえたスライムはカバンの中へ。そのスライムで水分を回復するか、カバンごと投げて相手にぶつけてクラッシュさせるか…使い道で戦略が分かれます。",
    image: "assets/img/works/garden-dash/kv.webp", // 完成したキービジュアル（カミエナさんのドライブ「ガーデンダッシュ.png」3840×2160 を縮小しただけ）
    imageAlt: "『ガーデンダッシュ』のキービジュアル",
    imageNote: "開発中の画像です",
    tags: ["『ガーデンハント』続編", "8人でレース"],
    specs: [
      ["ジャンル", "ヌメヌメ × レースアクション"],
      ["プラットフォーム", "未定"],
      ["発売時期", "未定"],
    ],
    note: "冬コミC109で、α版を無料配布しました！ 続報は決まりしだいお知らせします。お楽しみに♪",
    links: [{ type: "x", label: "続報は X で", url: "https://x.com/KamiEna_Game" }],
  },

  {
    id: "new",
    secret: true,
    title: "？？？",
    titleEn: "New Game",
    status: "dev",
    statusLabel: "開発中",
    color: "sky",
    genre: "新作ゲーム",
    catch: "ただいま、新しいゲームをこっそり開発中…！ どんなゲームかは、まだヒミツです。続報をお楽しみに♪",
    image: "assets/img/works/new/kv.webp",
    imageAlt: "新作ゲーム（タイトル未発表）。はてなマークの積み木",
    specs: [
      ["ジャンル", "？？？"],
      ["プラットフォーム", "？？？"],
      ["発売時期", "？？？"],
    ],
    links: [{ type: "x", label: "続報は X で", url: "https://x.com/KamiEna_Game" }],
  },
];
