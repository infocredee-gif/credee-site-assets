/* トップページ（/）
   このファイルは tools/gen_top.py が生成します。直接編集しないでください。
   直すときは assets/toppage/toppage-mock.html を編集して、スクリプトを再実行します。 */
document.addEventListener("DOMContentLoaded", function () {
  var here = window.location.pathname.replace(/\/$/, "");
  if (here !== "" && here !== "/".replace(/\/$/, "")) { return; }

  var fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@300;400&display=swap";
  document.head.appendChild(fonts);

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://infocredee-gif.github.io/credee-site-assets/top-page.css";

  /* CSSが届いてから本文を入れる。入れ終わったら、headで隠した表示を戻す */
  var started = false;
  var start = function () {
    if (started) { return; }
    started = true;

    var wrap = document.createElement("div");
    wrap.className = "credee-top";
    wrap.innerHTML = "\n\n<!-- ===================== 00 ヘッダー ===================== -->\n<!-- ===================== 01 ファーストビュー ===================== -->\n<section class=\"fv\">\n  <div class=\"pic\">\n    <video class=\"mv\" poster=\"https://infocredee-gif.github.io/credee-site-assets/top-mv-poster.webp\" muted playsinline preload=\"metadata\" aria-label=\"植物由来シリカの紹介動画\">\n      <source src=\"https://infocredee-gif.github.io/credee-site-assets/top-mv.mp4\" type=\"video/mp4\">\n    </video>\n  </div>\n  <button class=\"mvsound\" type=\"button\" aria-pressed=\"false\" aria-label=\"音を出す\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z\"></path><g class=\"ic-mute\"><path d=\"M16.2 9.6l4.2 4.8\"></path><path d=\"M20.4 9.6l-4.2 4.8\"></path></g><g class=\"ic-sound\"><path d=\"M15.8 9.2a4 4 0 010 5.6\"></path><path d=\"M18.4 7.1a7.4 7.4 0 010 9.8\"></path></g></svg><span class=\"lbl\">音を出す</span></button>\n  <div class=\"scroll\">SCROLL</div>\n\n  <nav class=\"fvnav\">\n    <a href=\"#ch1\">知る<small>Know</small></a>\n    <a href=\"#ch2\">選ぶ<small>Choose</small></a>\n    <a href=\"#ch3\">ともに<small>Together</small></a>\n  </nav>\n</section>\n\n<section class=\"fvc\">\n  <div class=\"pic\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2560x1600_v-frms_98907e7b-14ff-4354-8a98-0b1deb852eb3.webp\" alt=\"\"><div class=\"veil\"></div></div>\n  <div class=\"welcome\">シリカ市場には、<br>まだ十分に知られていない<br>大切な事実があります。</div>\n  <div class=\"title\"><h1>植物由来シリカという<br>〝正しい選択〟</h1></div>\n</section>\n\n\n<!-- ===================== 章の扉 一 ===================== -->\n<!-- 写真を画面に留め、下の 02 の文字がその上を流れる。囲み（.pinwrap）の終わりで留め置きが外れる。\n     見出しと右の暗がりは留めない（.capfloat に入れて普通に流す） -->\n<div class=\"pinwrap\">\n<div class=\"chapter\" id=\"ch1\">\n  <div class=\"pic\">\n    <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2400x825_v-frms_2523279f-e8b7-40a1-98d8-74aa7a3bd9c4.webp\" alt=\"\">\n  </div>\n</div>\n<div class=\"capfloat\">\n  <div class=\"shade-r\"></div>\n  <div class=\"cap\"><h2>知る</h2><p>— Know —</p></div>\n</div>\n\n\n<!-- ===================== 02 鉱物由来シリカについて ===================== -->\n<section class=\"s02\">\n  <div class=\"inner narrow\">\n    <div class=\"head c\">\n      <h2>現在、市場には<br>鉱物由来と植物由来の<br>シリカ商品があります。</h2>\n      <p class=\"en\">Silica</p>\n    </div>\n\n    <p>鉱物由来シリカは結晶性という特有の構造を持つため、<br>粒子が比較的大きく、体内で吸収されにくい傾向があります。</p>\n\n    <div class=\"fig\">\n      <div class=\"pic r169\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-1640x923_v-fms_524bb0df-c68a-4592-b013-a29406777bdd.webp\" alt=\"\"></div>\n      <p class=\"cap2\">時間の経過とともに、粒子は再び大きくなります。</p>\n    </div>\n\n    <p>近年は人為的な技術により非晶質化や微細化の取り組みも進んでいますが、鉱物由来シリカは本来の性質として、時間の経過とともに重合や再結晶化が起こり、粒子が再び大きくなります。</p>\n\n    <p class=\"closing\">これは鉱物由来シリカが示す自然な挙動であり、<br>優劣ではなく“由来による特性の違い”として理解されるべきものです。</p>\n  </div>\n</section>\n\n\n</div><!-- /pinwrap（知る） -->\n\n\n<!-- ===================== 03 植物由来シリカについて ===================== -->\n<section class=\"s03\">\n  <div class=\"inner narrow\">\n    <p class=\"kv\">Plant-derived</p>\n    <p>その一方で、植物由来シリカは生物由来であり、私たちの体内に存在するシリカ（オルトシリカ）と同じ形をしているため親和性が高く、吸収率は鉱物由来シリカと比べ<span class=\"n\">約1.8倍</span>であることが臨床試験で示唆されています。</p>\n    <!-- 2026-10-30、ユーザー指示で左右2段組み（図44%／本文）をやめ、\n         02（鉱物由来）と同じ形にした。図を全幅16:9にして上下に並べることで、\n         鉱物由来「粒が大きくなる→通れない」と\n         植物由来「凝集しない→通る」が、同じ幅・同じ形で見比べられる。\n         縦長(5:6)の枠のままだと横長の図は47%しか残らず、\n         通り抜けた先の粒が全部切れていた（実測） -->\n    <div class=\"fig\">\n      <div class=\"pic r169\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-1640x923_v-fms_bba08cc6-534b-4b76-a65f-df14e434f3d6.webp\" alt=\"腸の内側から腸壁を通り抜け、血管に入っていく小さなオルトシリカ\"></div>\n      <div class=\"pic sq\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-800x800_v-fs_8b1fb83b-e9a1-4ffd-ac9d-4e762ae0c9b6.webp\" alt=\"左の図で腸壁を通り抜けている粒のひとつを拡大したもの。オルトケイ酸 H4SiO4 の分子模型\"></div>\n      <svg class=\"zoom\" viewBox=\"0 0 145 50\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M 2.0 24.3 C 30.0 27.7, 62.2 30.5, 95.8 14.2 L 91.4 2.0 L 143.0 9.3 L 108.2 48.0 L 103.7 35.8 C 67.5 44.9, 32.6 34.9, 2.0 24.3 Z\"/></svg>\n    </div>\n    <p class=\"punch\">同じ量を飲んでも、<br>体が取り込む量には<br>大きな違いが生まれます。</p>\n  </div>\n</section>\n\n\n<!-- ===================== 04 / 05 エビデンス ===================== -->\n<section class=\"s04\">\n  <div class=\"inner\">\n\n    <div class=\"evi\">\n      <p class=\"kv\">Evidence 01</p>\n      <h3>医療機関による<br>「吸収率比較試験で植物由来シリカの優位性」<br>が示唆されています。</h3>\n      <div class=\"grid\">\n        <div>\n          <div class=\"pic r43\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2160x1620_v-frms_a73447b4-7dd0-4d57-8afd-c2dc9872880e.webp\" alt=\"\" style=\"object-fit:contain\"></div>\n        </div>\n        <div>\n          <p class=\"spec\">\n            試験実施機関　　東京予防医療クリニック<br>\n            対象者数　　　　20名（各群10名）<br>\n            服用期間　　　　2か月間<br>\n            試験方法　　　　Oligo Scan<br>\n            　　　　　　　　（吸光光度法による体内ミネラル検査）<br>\n            実施時期　　　　2025年10〜12月\n          </p>\n        </div>\n      </div>\n      <p class=\"ref\">※健常者を対象に各種ケイ素源の吸収率を比較した試験では、水に溶けたオルトケイ酸が43％、コロイドシリカが1％、固形の植物に含まれるケイ酸体（バナナ）が4％でした。単分子のケイ酸はよく吸収され、粒子状のものは重合が進むほど吸収されにくくなると報告されています（Sripanyakorn S, et al. Br J Nutr. 2009;102(6):825-834.）</p>\n    </div>\n\n    <div class=\"evi evi-c\">\n      <p class=\"kv\">Evidence 02</p>\n      <h3>専門家からも<br>「植物由来シリカは体内利用性が高い」と<br>評価されています。</h3>\n      <div class=\"solo\">\n        <p class=\"quote\">ケイ素は、腸から吸収されて<br>はじめて体の役に立ちます。<br>吸収されるのは、水に溶けた<br>オルトケイ酸という形のときだけです。<br><br>植物由来のシリカは、<br>もともと植物の中にこの形で存在しています。<br>だから腸からよく吸収され、血液を巡って、<br>骨や皮膚、血管の修復に使われていく。<br><br>臨床の現場で患者さんを診てきた立場から、<br>同じケイ素を補うのであれば、<br>植物由来を選ばれることをお勧めします。</p>\n        <div class=\"person\">\n          <div class=\"face96\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_b9677139-8de7-4b81-9066-b9f32c5bb1b7.webp\" alt=\"医学博士 森 吉臣 先生\"></div>\n          <div class=\"name\">医学博士　森　吉臣 先生<span>獨協医科大学 名誉教授<br>一般社団法人 植物性シリカ普及協会 代表理事</span></div>\n        </div>\n      </div>\n    </div>\n\n  </div>\n</section>\n\n\n<!-- ===================== 章の扉 二 ===================== -->\n<!-- ここは留めない。今までどおり普通に流す。（2026-10-28） -->\n<div class=\"chapter\" id=\"ch2\">\n  <div class=\"pic\">\n    <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2000x688_v-frms_927314eb-475c-4a98-8609-3d4fd1a15d6c.webp\" alt=\"\">\n    <div class=\"shade-r\"></div>\n  </div>\n  <div class=\"cap\"><h2>選ぶ</h2><p>— Choose —</p></div>\n</div>\n\n\n<!-- ===================== 06 価格について ===================== -->\n<section class=\"s06\">\n  <div class=\"inner narrow c\">\n    <div class=\"vline\"></div>\n    <p class=\"kv c\">Price</p>\n    <p class=\"big\">また価格面でも、<br>当社の植物由来シリカ商品は<br>鉱物由来シリカ商品の<span class=\"n\">約1/3</span>と<br>続けやすい価格に設定しています。</p>\n    <p>これは、シリカを一部の限られた人だけのものにしたくない<br>という想いからです。</p>\n    <p class=\"q\">「誰もが気軽に選べて、<br>無理なく続けられる存在でありたい」</p>\n    <p>そのこだわりが、私たちの価格設定に込められています。</p>\n  </div>\n</section>\n\n\n<!-- ===================== 07 知らないままの損失 ===================== -->\n<section class=\"s07\">\n  <div class=\"pic\">\n    <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2400x1625_v-frms_7ce96105-230f-4c4d-912c-212668200b30.webp\" alt=\"\">\n    <div class=\"veil-flat\"></div>\n  </div>\n  <div class=\"body\">\n    <div class=\"inner mid c\">\n      <div class=\"vline\"></div>\n      <h2>知らないまま<br>鉱物シリカを選んでいる消費者は、<br>気づかぬうちに大きな損をしています。</h2>\n      <p>\n        私たちは、この事実を一人でも多くの方に届けたいと心から願っています。<br>\n        間違った選択によって、大切なお金や健康を損ねてほしくない。<br>\n        せっかくの努力や想いが、知らなかったという理由だけで報われない状況をなくしたい。\n      </p>\n      <p>\n        正しい情報を知ることで、誰もが“節約できたお金で、<br>\n        自分のために、そして大切な誰かのために<br>\n        より良い選択”を増やすことができます。<br>\n        その積み重ねが、日々の生活を今より少しでも明るく、豊かで、幸せなものに<br>変えてくれると信じています。\n      </p>\n    </div>\n  </div>\n</section>\n\n\n<!-- ===================== 08 正しい選択とは ===================== -->\n<section class=\"s08\">\n  <div class=\"inner\">\n    <h2>正しい選択とは──<br>植物由来シリカを選ぶこと。</h2>\n\n    <div class=\"three\">\n      <div class=\"it\"><div class=\"ic\" style=\"border:none;background:none;width:96px;height:96px\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-192x192_d9279412-8391-4e69-8f72-52387ce4696d.webp\" alt=\"\" style=\"width:100%;height:100%;object-fit:contain\"></div><p class=\"lb\">吸収が良い。</p></div>\n      <div class=\"it\"><div class=\"ic\" style=\"border:none;background:none;width:96px;height:96px\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-192x192_6991da43-b9b0-4931-8d44-e6e46ceb57c7.webp\" alt=\"\" style=\"width:100%;height:100%;object-fit:contain\"></div><p class=\"lb\">体に優しい。</p></div>\n      <div class=\"it\"><div class=\"ic\" style=\"border:none;background:none;width:96px;height:96px\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-192x192_6dae98ce-2745-4776-95e6-47b3f7a7184f.webp\" alt=\"\" style=\"width:100%;height:100%;object-fit:contain\"></div><p class=\"lb\">価格は手頃で、<br>続けやすい。</p></div>\n    </div>\n\n    <div class=\"narrow c\" style=\"margin-top:92px\">\n      <p class=\"big\">だからこそ、多くの人の健康や美しさ、<br>そして日々の小さな喜びにつながっていく。</p>\n      <p>\n        続けやすさは、心と暮らしにゆとりを生みます。<br>\n        そのゆとりが、利用される方自身や大切な人の未来を少しずつ<br>豊かにしていく力になると、私たちは信じています。\n      </p>\n      <p>\n        誰もがそんな前向きな選択を自然にできるように──<br>\n        植物由来シリカを選ぶという“正しいあたりまえ”を広げていきたい。<br>\n        それが私たちの願いです。\n      </p>\n    </div>\n  </div>\n</section>\n\n\n<!-- ===================== 章の扉 三 ===================== -->\n<!-- 写真を画面に留め、下の 09（お客様の声）がその上を流れる。\n     見出しと右の暗がりは留めない（.capfloat に入れて普通に流す） -->\n<div class=\"pinwrap\">\n<div class=\"chapter\" id=\"ch3\">\n  <div class=\"pic\">\n    <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2400x825_v-frms_eeb2ecb8-f211-42c6-a66f-729f5ff3656a.webp\" alt=\"\">\n  </div>\n</div>\n<div class=\"capfloat\">\n  <div class=\"shade-r\"></div>\n  <div class=\"cap\"><h2>ともに</h2><p>— Together —</p></div>\n</div>\n\n\n<!-- ===================== 09 選ばれた方の声 ===================== -->\n<section class=\"s09\">\n  <div class=\"inner\">\n    <div class=\"head c\">\n      <h2>植物由来シリカを選ばれた方の声</h2>\n      <p class=\"en\">Voice</p>\n    </div>\n\n    <div class=\"voices\">\n      <div class=\"card\">\n        <div class=\"hd\">\n          <div class=\"face\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_ee97e3bc-83ab-4c7b-8c5d-ea46a650fc26.webp\" alt=\"\"></div>\n          <p class=\"attr\">健康意識の高い<br>40代女性<br>（家族の健康も気にかける）</p>\n        </div>\n        <p class=\"tx\">「体にやさしいものを選びたいと思い、植物由来を選びました。続けやすい価格なので、家族にも安心して勧められます。」</p>\n      </div>\n\n      <div class=\"card\">\n        <div class=\"hd\">\n          <div class=\"face\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_d167a6ad-cb59-49d7-bd94-f4feb2b1b8cd.webp\" alt=\"\"></div>\n          <p class=\"attr\">違いを知らなかった<br>40代女性<br>（友人のすすめで植物由来へ）</p>\n        </div>\n        <p class=\"tx\">「シリカに鉱物由来と植物由来があることを知らず、いつの間にか鉱物由来を選んでいました。友人に植物由来を勧められて替えてみたところ、続けやすい価格で、体の軽さや肌の調子の変化を夫婦ともに実感しています。」</p>\n      </div>\n\n      <div class=\"card\">\n        <div class=\"hd\">\n          <div class=\"face\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_f42f75ab-79da-4672-992d-9305c1df8009.webp\" alt=\"\"></div>\n          <p class=\"attr\">鉱物由来の価格に負担を感じていた<br>50代男性<br>（続けやすさを重視）</p>\n        </div>\n        <p class=\"tx\">「鉱物由来は価格が高く、続けるのが正直大変でした。植物由来は手頃で続けやすく、しかも吸収性も良いと知って、今はこちらを選んでいます。」</p>\n      </div>\n\n      <div class=\"card\">\n        <div class=\"hd\">\n          <div class=\"face\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_75b1a269-196f-4001-8fe7-a80200397038.webp\" alt=\"\"></div>\n          <p class=\"attr\">健康寿命を意識する<br>60代女性<br>（無理なく続けたい）</p>\n        </div>\n        <p class=\"tx\">「価格が手頃で続けやすいのがありがたいです。いつまでも元気で生活できるように毎日の習慣として続けていきます。」</p>\n      </div>\n\n      <div class=\"card\">\n        <div class=\"hd\">\n          <div class=\"face\"><img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-256x256_0d51bc4c-23bd-4791-b9ae-cc55c94d86a9.webp\" alt=\"\"></div>\n          <p class=\"attr\">鉱物由来を使っていた<br>40代男性<br>（吸収の違いを実感）</p>\n        </div>\n        <p class=\"tx\">「ずっと鉱物由来を使っていましたが、とくに実感があまりありませんでした。植物由来に替えてから、体の調子が整いやすくなり、吸収の違いを感じています。」</p>\n      </div>\n\n      <div class=\"card\"></div>\n    </div>\n  </div>\n</section>\n\n\n</div><!-- /pinwrap（ともに） -->\n\n\n<!-- ===================== 10 愛と繋がり ===================== -->\n<section class=\"s10\">\n  <div class=\"inner\">\n    <div class=\"grid\">\n      <div>\n        <div class=\"pic r43\">\n          <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-864x648_v-fs_b3a29489-ee34-4048-97a8-300e69fb1199.webp\" alt=\"\">\n        </div>\n      </div>\n      <div>\n        <div class=\"head\">\n          <h2>「愛と繋がり」──<br>それが私たち<br>株式会社クレディーの<br>原点です。</h2>\n          <p class=\"en\">Message</p>\n        </div>\n        <p>\n          シリカを研究し製造する私たち、<br>製品を届ける人、<br>\n          そして日々の健康のためにシリカを選ぶ皆さま。<br>\n          そのすべての方々と同じ目線で、<br>同じ未来を見つめながら歩んでいきたいと考えています。\n        </p>\n        <p>\n          正しい知識が広がれば、<br>もっと多くの方が健やかな毎日を手に入れられる。<br>\n          その積み重ねが、一人ひとりの健康寿命を伸ばし、<br>人生をより豊かにしていく。<br>\n          私たちはその未来を本気で実現したいと思っています。\n        </p>\n        <p>\n          シリカを通して、人々の暮らしにやさしく寄り添い、<br>力になれる存在でありたい。<br>\n          植物由来シリカを選ぶ方々と共に、<br>その未来を育てていくこと。<br>\n          それが、<br>私たちクレディーの変わらない想いです。\n        </p>\n      </div>\n    </div>\n  </div>\n</section>\n\n\n<!-- ===================== 11 CTA ===================== -->\n<section class=\"s11\">\n  <div class=\"pic\">\n    <img src=\"https://storage.googleapis.com/studio-design-asset-files/projects/7kad69mbO3/s-2400x1250_v-frms_bee28eb1-cd33-4e57-9b4f-5525972d1cf2.webp\" alt=\"\">\n    <div class=\"shade-c\"></div>\n  </div>\n  <div class=\"body\">\n    <div class=\"inner\">\n      <h2>植物由来シリカを、<br>共に広げてくださる方へ。</h2>\n      <p class=\"en\">Contact</p>\n      <div class=\"ctas\">\n        <div class=\"bx\">\n          <h3>お取り扱いをご検討の方</h3>\n          <p>素材や試験結果の資料、<br>お取り扱いの条件をご案内いたします。</p>\n          <a class=\"btn btn-w-fill\" href=\"/inquiry\">資料請求・お問い合わせ</a>\n        </div>\n        <div class=\"bx\">\n          <h3>商品をお求めの方</h3>\n          <p>オンラインショップで<br>お買い求めいただけます。</p>\n          <a class=\"btn btn-w\" href=\"https://silicanoaruseikatsu.com/\" target=\"_blank\" rel=\"noopener\">オンラインショップ</a>\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n\n\n<!-- ===================== 12 News / BtoB ===================== -->\n<section class=\"s12 tight\">\n  <div class=\"inner\">\n    <p class=\"kv\">News</p>\n    <div class=\"news\">\n      <div class=\"row\"><span class=\"d\">2026.08</span><span>水のOEM受託を開始しました。</span></div>\n      <div class=\"row\"><span class=\"d\">—</span><span>機能性表示食品（脂肪・血糖値）のOEM受託のご相談を始めました。</span></div>\n      <div class=\"row\"><span class=\"d\">—</span><span>正規販売店に関するお知らせ</span></div>\n    </div>\n    <p style=\"text-align:right;margin-top:26px\"><a class=\"link\" href=\"/cms\">一覧を見る</a></p>\n\n    <div class=\"biz\" id=\"biz\">\n      <div class=\"bx\">\n        <h3>研究開発・製造</h3>\n        <p>もみ殻を高温で二次燃焼させ、安全な非晶質のケイ素だけを取り出し、抽出から溶液化までを、自社の設備で行っています。</p>\n        <a class=\"link\" href=\"/development\">研究開発ストーリーへ</a>\n      </div>\n      <div class=\"bx\">\n        <h3>原料・ＯＥＭのご相談</h3>\n        <p>原料供給から製品化まで、一貫した体制でご対応いたします。</p>\n        <a class=\"link\" href=\"/inquiry\">お問い合わせへ</a>\n      </div>\n      <div class=\"bx\">\n        <h3>販売代理店をお考えの方</h3>\n        <p>お取り扱いの条件は、ご相談いただいた方へ個別にご案内しております。</p>\n        <a class=\"link\" href=\"/inquiry\">お問い合わせへ</a>\n      </div>\n    </div>\n  </div>\n</section>\n\n\n<!-- ===================== 13 フッター ===================== -->\n</body>\n</html>\n\n</body></html>\n";

    var headerEl = document.querySelector("header");
    if (headerEl) {
      /* ヘッダーより後ろにある既存の中身を、フッター以外すべて隠して差し込む。
         以前は footer で break していたが、STUDIOのトップページでは
         フッターの「後ろ」にも旧コンテンツが5つ並んでいて（Message／NEW SERVICE／
         CREDEEの取り組み／Technology／News、合わせて約2,800px）、
         そこに手が届かず、フッターの下に古いページが丸ごと見えていた。
         2026-10-31に実測して判明。break をやめ、フッターだけ飛ばして最後まで見る。 */
      var node = headerEl.nextElementSibling;
      while (node) {
        var tag = node.tagName ? node.tagName.toLowerCase() : "";
        var isFooter = (tag === "footer" || node.getAttribute("role") === "contentinfo");
        var toHide = node;
        node = node.nextElementSibling;
        if (!isFooter) { toHide.style.setProperty("display", "none", "important"); }
      }
      headerEl.insertAdjacentElement("afterend", wrap);
    } else {
      document.body.appendChild(wrap);
    }

    /* 固定ヘッダーのぶんだけ本文を下げる。高さは幅で変わるので実測する。 */
    var fit = function () {
      if (!headerEl) { return; }
      headerEl.style.setProperty("z-index", "99999", "important");
      headerEl.style.setProperty("position", "fixed", "important");
      headerEl.style.setProperty("top", "0", "important");
      var h = headerEl.getBoundingClientRect().height;
      if (h > 0) {
        wrap.style.setProperty("margin-top", h + "px", "important");
        var fv = wrap.querySelector(".fv");
        if (fv) {
          /* 高さはCSSに任せる（動画に合わせて縦に積む）。
             ここで画面の高さを入れると、縦長の窓で動画の上下に白が大きく余る。
             ヘッダーの実測値だけ、CSSが使えるように変数で渡す。 */
          fv.style.removeProperty("height");
          fv.style.setProperty("--hdr", h + "px");
        }
      }
    };
    fit();

    /* ファーストビューの動画（2026-11-17・ユーザー指定）
         音    はじめは無音で自動再生。ボタンを押したときだけ音が出る
               （ブラウザが音付きの自動再生を禁止しているため、この形以外にできない）
         回数  1回だけ。繰り返さない
         終わり 最後の画（商品が全部並んだカット）で止まる */
    var mv = wrap.querySelector(".fv video.mv");
    var mvBtn = wrap.querySelector(".fv .mvsound");
    if (mv) {
      mv.muted = true;
      mv.loop = false;
      mv.playsInline = true;
      var play = function () {
        var p = mv.play();
        if (p && p.catch) { p.catch(function () {}); }
      };
      /* 「動きを減らす」設定の人には、自動では流さない。ポスターのまま置く */
      var calm = window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!calm) { play(); }

      /* 最後まで流すと、白くフェードアウトした、ほとんど真っ白な画で止まる。
         1コマずつ明るさを測って、フェードの始まりは 25.60秒 と分かった
         （25.00〜25.57秒は明るさ205.5で一定。25.70秒で216.7まで上がる）。
         その直前で止めて、商品が全部並んだ画を残す。
         動画そのものは切っていないので、数値を変えれば止める位置を動かせる。 */
      var MV_STOP = 25.55;
      var MV_FADE = 0.45;   /* 音を出している人向け。止まる前に音量を落とす */
      var mvStopped = false;
      mv.addEventListener("timeupdate", function () {
        if (mvStopped) { return; }
        var left = MV_STOP - mv.currentTime;
        mv.volume = left >= MV_FADE ? 1 : (left <= 0 ? 0 : left / MV_FADE);
        if (left <= 0) {
          mvStopped = true;
          mv.pause();
          mv.currentTime = MV_STOP;
          /* 止まっている間だけ、押せることが分かるようにする（CSSで指の形にする） */
          mv.classList.add("mv-done");
          mv.setAttribute("title", "もう一度見る");
        }
      });

      /* 頭から流し直す。音のボタンからも、動画を押したときからも、ここを通る */
      var replay = function () {
        mvStopped = false;
        mv.volume = 1;
        mv.currentTime = 0;
        mv.classList.remove("mv-done");
        mv.removeAttribute("title");
        play();
      };

      /* 止まったあと、動画を押すともう一度流れる（ユーザー選択・2026-11-18）。
         ボタンを増やさない代わりに、押せることに気づきにくい。
         そのぶん、指の形と吹き出し（title）で知らせる。
         再生中に押しても何も起きない（うっかり止めてしまわないように）。 */
      mv.addEventListener("click", function () {
        if (mvStopped) { replay(); }
      });

      if (mvBtn) {
        mvBtn.addEventListener("click", function () {
          mv.muted = !mv.muted;
          var on = !mv.muted;
          mvBtn.classList.toggle("sound-on", on);
          mvBtn.setAttribute("aria-pressed", on ? "true" : "false");
          mvBtn.setAttribute("aria-label", on ? "音を消す" : "音を出す");
          var lbl = mvBtn.querySelector(".lbl");
          if (lbl) { lbl.textContent = on ? "音を消す" : "音を出す"; }
          /* 止まったあとに音を出したときは、頭から流し直す */
          if (on && mvStopped) { replay(); }
          else if (on && mv.paused) { play(); }
        });
      }
    }
    /* News欄をSTUDIOのCMS（Posts）とつなぐ（2026-12-23・ユーザー指定）
         手書きの3行のままだと、CMSに記事を公開してもトップは変わらなかった。
         STUDIOの「07 News」（CMS連動の一覧・最新3件）はページに残っていて、上の処理で非表示にしている。
         そこから日付・タイトル・リンクを読み取り、手書きの行と入れ替える。
         読み取れないときは、手書きの行をそのまま残す。 */
    var newsBox = wrap.querySelector(".news");
    var fillNews = function () {
      if (!newsBox) { return true; }
      var links = document.querySelectorAll('a[href^="/posts/"]');
      var rows = [];
      var seen = {};
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var href = a.getAttribute("href");
        if (wrap.contains(a) || seen[href]) { continue; }
        var ps = a.querySelectorAll("p");
        if (ps.length < 2) { continue; }
        var t = ps[ps.length - 1].textContent.trim();
        if (!t) { continue; }
        seen[href] = true;
        rows.push({ href: href, d: ps[0].textContent.trim(), t: t });
      }
      if (!rows.length) { return false; }
      newsBox.textContent = "";
      rows.forEach(function (r) {
        var row = document.createElement("a");
        row.className = "row";
        row.href = r.href;
        var ds = document.createElement("span");
        ds.className = "d";
        ds.textContent = r.d || "—";
        var ts = document.createElement("span");
        ts.textContent = r.t;
        row.appendChild(ds);
        row.appendChild(ts);
        newsBox.appendChild(row);
      });
      return true;
    };
    if (!fillNews()) {
      /* CMSの一覧が後から描かれる場合に備えて、10秒まで待つ */
      var newsTries = 0;
      var newsTimer = window.setInterval(function () {
        newsTries += 1;
        if (fillNews() || newsTries >= 20) { window.clearInterval(newsTimer); }
      }, 500);
    }

    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    if (window.__topShow) { window.__topShow(); }
  };

  css.onload = start;
  css.onerror = start;            /* CSSが取れなくても本文は出す */
  window.setTimeout(start, 3000); /* 保険：遅くても3秒で出す */
  document.head.appendChild(css);
});
