"""index.html(한국어) → en/index.html, ja/index.html. 글을 고치면 아래 표도 고치고 다시 돌린다: python tools/make_lang.py
표에 빠진 한국어가 있으면 멈춘다."""
import io, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
U = "https://kanx030.github.io/kr-patches/"
DESC = re.search(r'name="description" content="([^"]+)"', io.open(R + "/index.html", encoding="utf-8").read())[1]
T = [  # 한국어, 영어, 일본어
(DESC, "Free Korean-language fan patches for Sengoku BASARA HD Collection, Sengoku BASARA: Sanada Yukimura-Den, Castlevania: SOTN Ultimate and Soukyugurentai, plus fan ports in progress.", "『戦国BASARA HDコレクション』『戦国BASARA 真田幸村伝』『月下の夜想曲 Ultimate』『蒼穹紅蓮隊 黄武出撃』の韓国語化パッチを無料で配布しています。制作中の移植版も紹介しています。"),
("<title>칸스의 한글패치 보관소</title>", "<title>Kans's Korean Patch Archive</title>", "<title>カンスの韓国語パッチ保管所</title>"),
('og:title" content="칸스의 한글패치 보관소"', 'og:title" content="Kans\'s Korean Patch Archive"', 'og:title" content="カンスの韓国語パッチ保管所"'),
('aria-label="언어"', 'aria-label="Language"', 'aria-label="言語"'),
('<a href="#patches">패치 목록</a>', '<a href="#patches">Patches</a>', '<a href="#patches">パッチ一覧</a>'),
("hidden>작업 중</a>", "hidden>In progress</a>", "hidden>制作中</a>"),
("hidden>자작 게임</a>", "hidden>My game</a>", "hidden>自作ゲーム</a>"),
('<a href="#feedback">오류 제보</a>', '<a href="#feedback">Report a bug</a>', '<a href="#feedback">不具合報告</a>'),
('<a href="#guide">적용 방법</a>', '<a href="#guide">How to apply</a>', '<a href="#guide">適用方法</a>'),
("☕ 후원하기", "☕ Support", "☕ 支援する"),
('aria-label="만드는 방식"', 'aria-label="How they are made"', 'aria-label="制作方針"'),
("정식 발매판처럼", "Like an official release", "公式版のように"),
("대사만 옮기고 끝내지 않습니다. 메뉴, 그림 속 글자, 로고, 동영상 자막까지 원본의 색과 배치에 맞춰 다시 만듭니다.", "Dialogue is only the start. Menus, text inside artwork, logos and video subtitles are all remade in Korean to match the original colors and layout.", "セリフだけでは終わりません。メニュー、画像内の文字、ロゴ、ムービーの字幕まで、原作の色と配置に合わせて韓国語で作り直します。"),
("음성까지 우리말로", "Korean voices too", "音声も韓国語で"),
("할 수 있는 작품은 대사를 한국어 음성으로 새로 녹음하고, 모든 음성에 한글 자막을 붙입니다.", "Where possible, the dialogue is newly voiced in Korean, and every voice line gets Korean subtitles.", "可能な作品ではセリフを韓国語音声で新しく収録し、すべての音声に韓国語字幕を付けます。"),
("일본어·영어 0개가 목표", "No untranslated text left", "未翻訳ゼロが目標"),
("남은 외국어가 없을 때까지 화면을 하나씩 확인하고, 실제 게임기와 에뮬레이터에서 돌려 봅니다.", "Every screen is checked until nothing is left untranslated, then tested on real consoles and emulators.", "未翻訳の文字がなくなるまで画面を一つずつ確認し、実機とエミュレーターで動かして確かめます。"),
("AI로 만들고, 손으로 다듬습니다", "Made with AI, finished by hand", "AIで作り、手で仕上げる"),
("번역과 분석에 AI를 쓰지만 그대로 내놓지 않습니다. 말투, 용어, 줄 나눔, 글자 위치까지 게임 화면에서 하나씩 보고 손으로 고칩니다.", "AI helps with translation and analysis, but its output is not released as is. Tone, terms, line breaks and text placement are checked in the game and corrected by hand.", "翻訳と解析にAIを使いますが、そのまま公開することはありません。口調、用語、改行、文字の位置までゲーム画面で一つずつ確かめ、手で直します。"),
("<h2>패치 목록</h2>", "<h2>Patches</h2>\n      <p class=\"muted lang-note\">These patches translate the games into Korean. They do not add English text.</p>", "<h2>パッチ一覧</h2>\n      <p class=\"muted lang-note\">ゲームを韓国語に翻訳するパッチです。</p>"),
('placeholder="게임 이름·기종으로 찾기" aria-label="목록에서 찾기"', 'placeholder="Search by game or platform" aria-label="Search the list"', 'placeholder="ゲーム名・機種で検索" aria-label="一覧から検索"'),
("찾는 패치가 없습니다.", "No matching patches.", "該当するパッチがありません。"),
("<h2>지금 만들고 있는 것</h2>", "<h2>In progress</h2>", "<h2>制作中</h2>"),
("<h2>자작 게임</h2>", "<h2>My own game</h2>", "<h2>自作ゲーム</h2>"),
("오류를 알려 주시면 최대한 빠르게 반영하겠습니다", "Found a bug? I'll fix it as quickly as I can", "不具合はできるだけ早く反映します"),
("깨진 글자, 어색한 번역, 멈춤, 남아 있는 일본어. 작은 것이라도 좋습니다.", "Broken text, awkward translation, freezes, leftover Japanese: nothing is too small.", "文字化け、不自然な翻訳、フリーズ、残っている日本語など、小さなことでもかまいません。"),
("알려 주신 내용은 확인하는 대로 고쳐서 새 판으로 올립니다.", "Once I confirm a report, I fix it and release a new version.", "ご報告は確認でき次第修正し、新しい版を公開します。"),
("써 보신 느낌과 의견도 꼭 들려주세요. 다음 패치가 그만큼 좋아집니다.", "Your impressions and ideas are welcome too. They make the next patch better.", "使ってみた感想やご意見もぜひお聞かせください。次のパッチの改善につながります。"),
("편한 곳으로 보내 주세요", "Use whichever is easiest", "ご都合のよい方法でどうぞ"),
("💬 패치를 받으신 <strong>카페 글의 댓글</strong>", "💬 A <strong>comment</strong> on the post where you found the patch", "💬 パッチを入手した<strong>投稿へのコメント</strong>"),
("🐞 패치 카드의 <strong>오류·오역 알리기</strong> (GitHub)", "🐞 <strong>Report a bug</strong> on the patch card (GitHub)", "🐞 各パッチの<strong>不具合・誤訳を報告</strong> (GitHub)"),
("어느 장면인지 적어 주시고, 화면 사진이 있으면 함께 보내 주시면 더 빨리 고칠 수 있습니다.", "Tell me which scene it was and attach a screenshot if you can. That makes it faster to fix.", "どの場面かを書き、画面写真があれば一緒に送っていただけると早く直せます。"),
("<h2>적용 방법</h2>", "<h2>How to apply</h2>", "<h2>適用方法</h2>"),
("원본 게임은 직접 가진 것을 씁니다. 이 사이트는 게임 파일을 올리지 않습니다.", "Use your own copy of the original game. This site does not host game files.", "ゲーム本体はご自身でお持ちのものを使ってください。このサイトではゲームのファイルを配布していません。"),
("패치 파일을 내려받아, 각 패치에 적힌 순서대로 원본에 적용합니다.", "Download the patch and apply it to the original, following the steps given for each patch.", "パッチをダウンロードし、それぞれの手順に沿って原本に適用します。"),
("적용이 안 되면 원본의 판본(지역·버전)이 패치와 맞는지 먼저 확인합니다.", "If it fails, first check that the region and version of your copy match the patch.", "適用できないときは、原本の地域とバージョンがパッチと合っているかを先に確認してください。"),
("<h2>후원</h2>", "<h2>Support</h2>", "<h2>支援</h2>"),
("해외에서 후원하기", "Support this work", "この活動を支援する"),
("한국 밖에서 보내실 때 쓰는 창구입니다.", "For supporters outside Korea. Contributions go toward buying original games, voice recording, test hardware and tools.", "韓国国外からの支援用の窓口です。原作ゲームの購入、音声収録、実機の確認機材、ツール制作に使います。"),
("해외 후원 창구는 준비 중입니다.", "International support is being set up. Thank you for your patience.", "海外からの支援窓口は準備中です。"),
("후원은 다음 패치로 돌아옵니다", "From Korea: Toss or bank transfer", "韓国国内から：Toss・銀行振込"),
("정식 발매판 같은 한글화, 음성까지 우리말로. 그 작업에 그대로 쓰입니다.", "This option needs a Korean bank account or the Toss app.", "韓国の銀行口座またはTossアプリが必要です。"),
("원본 게임 구입", "Original games", "原作ゲームの購入"), ("다음에 한글화할 게임을 삽니다", "Buying the next game to translate", "次に翻訳するゲームを買います"),
("한국어 음성 녹음", "Korean voice recording", "韓国語音声の収録"), ("대사를 우리말 음성으로 담습니다", "Recording the dialogue in Korean", "セリフを韓国語で収録します"),
("실기 확인 장비", "Test hardware", "実機の確認機材"), ("진짜 게임기에서 돌아가는지 봅니다", "Checking it on real consoles", "実際のゲーム機で動作を確かめます"),
("번역·도구 제작", "Translation and tools", "翻訳・ツール制作"), ("번역하고 패치 도구를 만듭니다", "Translating and building patch tools", "翻訳し、パッチツールを作ります"),
("☕ 커피 한 잔 값이면 큰 힘이 됩니다", "☕ The price of a coffee is a great help", "☕ コーヒー一杯分でも大きな力になります"),
('aria-label="후원 금액"', 'aria-label="Amount"', 'aria-label="金額"'),
("패치는 지금처럼 누구나 무료로 받을 수 있습니다.", "The patches stay free for everyone.", "パッチはこれからも誰でも無料で使えます。"),
("금액을 누르면 토스 송금으로 이어집니다. 휴대폰에서는 토스 앱이 열리고, 컴퓨터에서는 휴대폰으로 찍을 QR 코드가 나옵니다.", "Choosing an amount starts a Toss transfer: the app opens on a phone, and a QR code appears on a computer.", "金額を押すとTossの送金に進みます。スマートフォンではアプリが開き、パソコンではQRコードが表示されます。"),
("토스 앱이 열리지 않으면 아래 계좌번호로 보내 주세요.", "If the Toss app does not open, use the account number below.", "Tossアプリが開かない場合は、下の口座番号をご利用ください。"),
('aria-label="토스 송금으로 이어지는 QR 코드"', 'aria-label="QR code for a Toss transfer"', 'aria-label="Toss送金のQRコード"'),
('휴대폰 카메라로 찍으면 토스 앱 송금 화면으로 이어집니다. 앱이 바로 열리지 않으면 열린 화면의 "토스 앱으로 보내기"를 눌러 주세요.', "Scan it with your phone camera to open the Toss transfer screen. If the app does not open, press the Toss button on the page that appears.", "スマートフォンのカメラで読み取るとTossの送金画面が開きます。開かない場合は、表示されたページのTossボタンを押してください。"),
("다른 은행 앱으로 보내기 (계좌번호 보기)", "Korean bank transfer (show account number)", "韓国の銀行から送金（口座番号を表示）"),
("<dt>은행</dt>", "<dt>Bank</dt>", "<dt>銀行</dt>"), ("<dt>계좌번호</dt>", "<dt>Account</dt>", "<dt>口座番号</dt>"), (">복사</button>", ">Copy</button>", ">コピー</button>"),
("<dt>예금주</dt>", "<dt>Holder</dt>", "<dt>名義</dt>"), ("<dt>금액</dt>", "<dt>Amount</dt>", "<dt>金額</dt>"), ('id="acct-amount">자유', 'id="acct-amount">Any', 'id="acct-amount">自由'),
("입금은 자동으로 확인되지 않습니다.", "Transfers are not confirmed automatically.", "入金は自動では確認されません。"),
("후원 창구는 준비 중입니다.", "Support options are being set up.", "支援窓口は準備中です。"),
("이 사이트의 패치는 비공식 팬 제작물이며, 각 게임의 권리는 원 권리자에게 있습니다.", "The patches on this site are unofficial fan works. All rights to the games belong to their respective owners.", "このサイトのパッチは非公式のファン制作物です。各ゲームの権利は原権利者に帰属します。"),
('<h2 id="pay-title">후원하기</h2>', '<h2 id="pay-title">Support</h2>', '<h2 id="pay-title">支援する</h2>'),
('aria-label="닫기">닫기', 'aria-label="Close">Close', 'aria-label="閉じる">閉じる'),
("받아 주셔서 고맙습니다. 패치가 마음에 드시면 커피 한 잔으로 다음 작업을 도와주세요.", "Thank you for downloading. If you like the patch, a coffee helps the next one along.", "ダウンロードありがとうございます。気に入っていただけたら、コーヒー一杯分のご支援が次の制作の力になります。"),
(">괜찮아요</button>", ">No thanks</button>", ">閉じる</button>"),
]
src = io.open(R + "/index.html", encoding="utf-8", newline="").read().replace("\r\n", "\n")
for i, (lg, loc) in enumerate((("en", "en_US"), ("ja", "ja_JP")), 1):
    s = src.replace(DESC, T[0][i])
    for t in sorted(T[1:], key=lambda t: -len(t[0])):
        if t[0] not in s: sys.exit("index.html 에 없음: " + t[0])
        s = s.replace(t[0], t[i])
    s = s.replace('<html lang="ko">', '<html lang="%s">' % lg).replace("ko_KR", loc)
    s = s.replace('rel="canonical" href="%s"' % U, 'rel="canonical" href="%s%s/"' % (U, lg)).replace('og:url" content="%s"' % U, 'og:url" content="%s%s/"' % (U, lg))
    s = re.sub(r'(src|href)="((?:style\.css|[\w]+\.js)\?)', r'\1="../\2', s)
    s = s.replace('    <p id="lang-hint" class="lang-hint" hidden></p>\n', "")
    s = s.replace('<a href="./" lang="ko" hreflang="ko" aria-current="true">', '<a href="../" lang="ko" hreflang="ko">')
    for o in ("en", "ja"): s = s.replace('<a href="%s/" lang="%s" hreflang="%s">' % (o, o, o), '<a href="./" lang="%s" hreflang="%s" aria-current="true">' % (o, o) if o == lg else '<a href="../%s/" lang="%s" hreflang="%s">' % (o, o, o))
    left = [l for l in re.findall(r"[^\n]*[가-힣][^\n]*", s) if 'class="langs"' not in l]
    if left: sys.exit("번역 안 됨 (%s):\n%s" % (lg, "\n".join(left)))
    os.makedirs(R + "/" + lg, exist_ok=True); io.open(R + "/%s/index.html" % lg, "w", encoding="utf-8", newline="\n").write(s); print(lg, len(s))
