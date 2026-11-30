/* LINEキッズ（仮称）— interactive concept mockup (Japanese / English).
   Everything runs in the browser. No data is sent anywhere. */
(function () {
  "use strict";

  const LANG = /[?&]lang=en\b/.test(location.search) ? "en" : "ja";

  const STR = {
    ja: {
      concept: "<strong>コンセプトモックアップ</strong> · LINEヤフー株式会社の製品ではありません。保護者の署名活動のために作った「こうあってほしい」アプリの試作です。",
      kidMode: "👧 子どもの画面", parentMode: "👩 保護者の画面", modeAria: "画面の切り替え",
      tryIt: "ためしてみる", simNight: "🌙 夜9時にする", simSpend: "⏰ 今日の時間を使い切る", simReset: "↺ リセット",
      appPill: "LINEキッズ", parentPill: "保護者のLINE", back: "もどる",
      talk: "トーク", friends: "友だち", settings: "せってい",
      remaining: "今日のこり", min: "分", remainingAria: "今日の残り時間",
      members: (n) => `${n}人`, family: "家族", sticker: "スタンプ",
      addTitle: "友だちを追加する", addLead: "追加には保護者の承認が必要です。承認されるとトークできるようになります。",
      addBtn: "＋ 友だち追加をリクエスト", pendingLabel: "承認待ち", pendingSub: "保護者の承認を待っています",
      familyLabel: "家族", othersLabel: "友だち・グループ",
      subFamily: "保護者が登録 · 通常のLINEを使っています", subGroup: "保護者が承認したグループ", subFriend: "保護者が承認した友だち",
      aboutTitle: "このアプリについて", aboutText: "LINEキッズには、広告・課金・動画・ショッピング・ニュース・オープンチャットはありません。メッセージの削除や送信取消もできません。",
      todayTitle: "今日の使い方", usedToday: "今日つかった時間", dailyLimit: "1日の上限（保護者が設定）",
      helpTitle: "こまったときは", helpText: "いやなメッセージが来たら、トークの右上の「🚩 知らせる」をおしてね。おうちの人にそのトークだけが届きます。", helpBtn: "おうちの人に知らせる",
      qrTitle: "QRコードを見せる", qrText: "友だちに読み取ってもらうと、おたがいの保護者に承認のお知らせが届きます。",
      nameTitle: "名前で申請する", nameLabel: "友だちの名前", namePh: "例：そうた", defaultName: "そうた", requestBtn: "保護者に承認をリクエスト",
      addHeader: "友だち追加", stickerTray: "スタンプはすべて無料です", msgPh: "メッセージ", send: "送信", regularLine: "通常のLINE",
      nightTitle: "おやすみの時間です", nightText: (t) => `LINEキッズは ${t} まで休けい中。<br>おうちの人への連絡はできます。`, contactMom: "ママに連絡する",
      upTitle: "今日の時間はおしまい", upText: (m) => `1日の上限 ${m}分 を使いました。<br>家族への連絡はできます。`,
      parentTitle: "LINEキッズ 見守り", tabApprove: "承認", tabTime: "利用時間", tabWatch: "見守り", tabGrad: "移行",
      noRequests: "承認待ちのリクエストはありません ✅", requestsLabel: "お子さまへのリクエスト", groupInvite: "グループ招待", friendAdd: "友だち追加",
      deny: "見送る", approve: "承認する", logLabel: "これまでの対応",
      approved: (n) => `「${n}」を承認しました`, denied: (n) => `「${n}」を見送りました`,
      limitTitle: "1日の利用時間", limitLabel: "上限", limitNote: "上限に達すると、家族への連絡以外は使えなくなります。",
      bedTitle: "おやすみモード", bedSwitch: "夜間は使えないようにする", bedStartAria: "開始", bedEndAria: "終了", bedNote: "おやすみモード中も、保護者への連絡はできます。",
      bedOn: "おやすみモードをオンにしました", bedOff: "おやすみモードをオフにしました", bedStartSet: (t) => `開始を ${t} にしました`, bedEndSet: (t) => `終了を ${t} にしました`,
      watchTitle: "今日のようす", watchUsed: (m) => `利用時間 / 上限 ${m}分`, watchConn: "つながっている相手",
      privacyTitle: "プライバシーについて", privacyText: "1対1のトークの内容は保護者には見えません（お子さまが「おうちの人に知らせる」を使ったときだけ共有）。クラスなど大人数のグループのトークは、保護者も読めます。メッセージの削除・送信取消はできません。",
      connLabel: "つながっている相手", kindFamily: "家族", kindGroup: "承認済みグループ", kindFriend: "承認済みの友だち",
      gradDoneTitle: "移行の準備ができました", gradDoneText: "友だち・グループ・トーク履歴はそのまま通常のLINEアカウントに引き継がれます。（モックアップのため実際の移行は行われません）", undo: "元に戻す",
      gradTitle: "通常のLINEへの移行", gradText: "お子さまが一定の年齢になったら、友だち・グループ・トーク履歴を引き継いだまま、通常のLINEアカウントに移行できます。移行後もしばらくは「見守り」を続けるか選べます。", gradBtn: "移行の準備をはじめる",
      requested: "保護者に承認をリクエストしました", reported: "おうちの人に知らせました", resetDone: "最初の状態に戻しました",
      reqVia: "お子さまがQRコード・名前で申請", approvedSys: "保護者が承認しました", groupSys: "保護者が承認したグループです。グループのトークは保護者も見られます",
      welcomeGroup: "(コーチ) ようこそ！", welcomeFriend: "ともだちになれたね！",
      replyGroupNew: ["(コーチ) よろしくお願いします", "(コーチ) 土曜は9時集合です"], replyFriendNew: ["よろしくね！", "あそぼう！"],
    },
    en: {
      concept: "<strong>Concept mockup</strong> · Not a product of LY Corporation. A prototype of the app parents are asking for, made for a petition.",
      kidMode: "👧 Child's screen", parentMode: "👩 Parent's screen", modeAria: "Switch screen",
      tryIt: "Try it", simNight: "🌙 Jump to 9 pm", simSpend: "⏰ Use up today's time", simReset: "↺ Reset",
      appPill: "LINE Kids", parentPill: "Parent's LINE", back: "Back",
      talk: "Chats", friends: "Friends", settings: "Settings",
      remaining: "Left today", min: " min", remainingAria: "Time left today",
      members: (n) => `${n} people`, family: "Family", sticker: "Sticker",
      addTitle: "Add a friend", addLead: "A parent has to approve new friends. Once approved, you can chat.",
      addBtn: "+ Ask to add a friend", pendingLabel: "Waiting", pendingSub: "Waiting for a parent to approve",
      familyLabel: "Family", othersLabel: "Friends and groups",
      subFamily: "Added by a parent · uses regular LINE", subGroup: "Group approved by a parent", subFriend: "Friend approved by a parent",
      aboutTitle: "About this app", aboutText: "LINE Kids has no ads, in-app purchases, videos, shopping, news or OpenChat. Messages can't be deleted or unsent.",
      todayTitle: "Today", usedToday: "Used today", dailyLimit: "Daily limit (set by a parent)",
      helpTitle: "If something feels wrong", helpText: "If you get a mean message, tap \"🚩 Tell\" at the top right of the chat. Only that chat is shared with your parent.", helpBtn: "Tell my parent",
      qrTitle: "Show your QR code", qrText: "When a friend scans it, both families' parents get a request to approve.",
      nameTitle: "Ask by name", nameLabel: "Friend's name", namePh: "e.g. Sota", defaultName: "Sota", requestBtn: "Ask a parent to approve",
      addHeader: "Add a friend", stickerTray: "All stickers are free", msgPh: "Message", send: "Send", regularLine: "Regular LINE",
      nightTitle: "It's bedtime", nightText: (t) => `LINE Kids is resting until ${t}.<br>You can still message your parents.`, contactMom: "Message Mom",
      upTitle: "That's all for today", upText: (m) => `You've used today's ${m}-minute limit.<br>You can still message family.`,
      parentTitle: "LINE Kids for parents", tabApprove: "Approve", tabTime: "Time", tabWatch: "Overview", tabGrad: "Move on",
      noRequests: "No requests waiting ✅", requestsLabel: "Requests for your child", groupInvite: "Group invite", friendAdd: "Friend request",
      deny: "Decline", approve: "Approve", logLabel: "History",
      approved: (n) => `Approved "${n}"`, denied: (n) => `Declined "${n}"`,
      limitTitle: "Daily time limit", limitLabel: "Limit", limitNote: "When the limit is reached, only messages to family still work.",
      bedTitle: "Bedtime mode", bedSwitch: "Block use at night", bedStartAria: "Starts", bedEndAria: "Ends", bedNote: "Your child can still message you during bedtime.",
      bedOn: "Bedtime mode is on", bedOff: "Bedtime mode is off", bedStartSet: (t) => `Bedtime now starts at ${t}`, bedEndSet: (t) => `Bedtime now ends at ${t}`,
      watchTitle: "Today", watchUsed: (m) => `Used / ${m}-minute limit`, watchConn: "Contacts",
      privacyTitle: "Privacy", privacyText: "Parents can't read one-to-one chats (a chat is shared only when the child taps \"Tell my parent\"). Chats in large groups, such as a class group, can be read by parents too. Messages can't be deleted or unsent.",
      connLabel: "Contacts", kindFamily: "Family", kindGroup: "Approved group", kindFriend: "Approved friend",
      gradDoneTitle: "Ready to move on", gradDoneText: "Friends, groups and chat history carry over to a regular LINE account. (This is a mockup, so nothing actually moves.)", undo: "Undo",
      gradTitle: "Moving to regular LINE", gradText: "When your child reaches the age you choose, they can move to a regular LINE account and keep their friends, groups and chat history. You can keep the overview on for a while after.", gradBtn: "Start the move",
      requested: "Sent to a parent for approval", reported: "Your parent has been told", resetDone: "Back to the start",
      reqVia: "Your child asked by QR code or name", approvedSys: "Approved by a parent", groupSys: "This group was approved by a parent. Parents can see group chats",
      welcomeGroup: "(Coach) Welcome!", welcomeFriend: "We're friends now!",
      replyGroupNew: ["(Coach) Nice to have you", "(Coach) Saturday, meet at 9"], replyFriendNew: ["Hi!", "Want to play?"],
    },
  };

  // ---------- strings added for the full journey (setup, reports, group view, tour) ----------
  Object.assign(STR.ja, {
    simSetup: "▶ セットアップから体験",
    setupKidTitle: "まだ準備中です", setupKidText: "おうちの人のLINEで「LINEキッズ」のセットアップをしてもらってね。",
    setupTitle: "LINEキッズをはじめる",
    setupWelcome: "お子さま専用のLINEを、あなたのLINEから見守ります。新しいアカウントは要りません。", setupStart: "はじめる",
    setupStep: (n) => `ステップ ${n} / 4`,
    profTitle: "お子さまのプロフィール", profName: "名前（ニックネーム可）", profGrade: "学年", gradeOpt: (g) => `小学${g}年生`, profNote: "電話番号やメールアドレスは不要です。",
    linkTitle: "お子さまの端末とつなぐ", linkText: "お子さまの端末でLINEキッズをひらき、このQRコードを読み取ります。", linkBtn: "📱 お子さまの端末で読み取る（デモ）", linked: "つながりました ✅",
    famTitle: "家族を登録する", famText: "あなたのLINEの友だちから選びます。家族は通常のLINEのまま、お子さまとトークできます。", famYou: "（あなた）",
    timeTitle: "利用時間とおやすみ", next: "次へ", finish: "セットアップを完了",
    setupDone: "セットアップが完了しました。お子さまの端末でLINEキッズが使えます",
    harutoVia: "クラスでQRコードを交換（はるとくんの保護者も承認済み）", classVia: "担任の先生からの招待",
    reportBtn: "知らせる", groupSeen: "保護者も見られます",
    tabStage: "成長", stagesTitle: "成長に合わせた見守り", stagesLead: "お子さまの成長に合わせて、見守りの強さを選べます。",
    stageNames: { elem: "小学生", jhs: "中学生", hs: "高校生", grad: "卒業" },
    stageDesc: { elem: "友だち追加は保護者の承認制。グループのトークも見守れます。", jhs: "友だち追加は本人ができ、保護者にお知らせ。グループのトークは見えません。", hs: "安全な初期設定のまま本人が設定を選べます。保護者には利用時間と連絡先だけ。", grad: "友だちとトーク履歴を引き継いで、通常のLINEへ。" },
    stageSet: (n) => `「${n}」の見守りにしました`, stageNow: "いまの見守り", stageCur: "選択中",
    addedNotice: (n) => `「${n}」を友だちに追加しました（保護者にお知らせ）`, addedToast: "友だちに追加しました。保護者にお知らせが届きます",
    noticesLabel: "お知らせ（中学生以上）", groupsHidden: "中学生以上は、グループのトークは保護者に見えません。", reportConfirm: "おうちの人に、このトークを知らせました",
    reportsLabel: "お子さまからのお知らせ", reportFrom: (n) => `「${n}」とのトークを共有しました`, reportOpen: "トークを見る",
    groupsLabel: "グループのトーク（見守り）", groupsNote: "大人数のグループは保護者も読めます。1対1のトークは見えません。", readOnly: "閲覧のみ・保護者は書き込めません",
    noDelete: "LINEキッズでは、メッセージの削除・送信取消はできません",
    meanMsg: "なんで返事しないの？みんなに言いふらすからな",
    tourTitle: "ガイドツアー", tourPrev: "‹ 前へ", tourNext: "次へ ›", tourStart: "▶ ガイドツアーで体験", tourEnd: "ツアーを終える",
    tour: [
      ["保護者：セットアップ", "保護者のLINEから、プロフィール・端末のQR連携・家族・利用時間を設定します。画面の「次へ」で進めてください。"],
      ["保護者：リクエストを承認", "クラスの友だちと学級グループからリクエストが届きました。相手を確認して「承認する」を押してください。"],
      ["子ども：トークする", "承認された友だちとトークできます。メッセージやスタンプを送ってみましょう。自分のメッセージをタップすると、削除できないことがわかります。"],
      ["保護者：グループを見守る", "「見守り」タブで学級グループのトークを読めます（閲覧のみ）。1対1のトークは見えません。"],
      ["子ども：いやなメッセージを知らせる", "はるとから、いやなメッセージが届きました。右上の「知らせる」を押すと、このトークだけが保護者に共有されます。"],
      ["保護者：お知らせを確認", "「見守り」タブにお子さまからのお知らせが届きました。「トークを見る」で内容を確認できます。"],
      ["子ども：おやすみモード", "夜9時になると休けい表示に。家族への連絡だけはできます。"],
      ["保護者：成長に合わせて", "「成長」タブで、小学生・中学生・高校生と見守りの段階を選べます。最後は友だちとトーク履歴を引き継いで通常のLINEへ。"],
    ],
  });
  Object.assign(STR.en, {
    simSetup: "▶ Start from setup",
    setupKidTitle: "Not set up yet", setupKidText: "Ask your parent to set up LINE Kids from their LINE.",
    setupTitle: "Set up LINE Kids",
    setupWelcome: "Look after your child's own LINE from your LINE. No new account needed.", setupStart: "Start",
    setupStep: (n) => `Step ${n} of 4`,
    profTitle: "Your child's profile", profName: "Name (a nickname is fine)", profGrade: "School year", gradeOpt: (g) => `Grade ${g}`, profNote: "No phone number or email address needed.",
    linkTitle: "Link your child's device", linkText: "Open LINE Kids on your child's device and scan this QR code.", linkBtn: "📱 Scan on the child's device (demo)", linked: "Linked ✅",
    famTitle: "Add family", famText: "Pick from your LINE friends. Family keep using regular LINE and can chat with your child.", famYou: "(you)",
    timeTitle: "Usage time and bedtime", next: "Next", finish: "Finish setup",
    setupDone: "Setup finished. LINE Kids is ready on your child's device",
    harutoVia: "Swapped QR codes in class (Haruto's parent approved too)", classVia: "Invite from the class teacher",
    reportBtn: "Tell", groupSeen: "Parents can see",
    tabStage: "Stages", stagesTitle: "Oversight that grows with your child", stagesLead: "Choose how closely to look after your child as they grow.",
    stageNames: { elem: "Elementary", jhs: "Junior high", hs: "High school", grad: "Graduation" },
    stageDesc: { elem: "Parents approve new friends and can read group chats.", jhs: "Children add friends themselves and parents are notified. Group chats aren't visible.", hs: "Safe defaults, but the teen chooses settings. Parents see only time and contacts.", grad: "Move to regular LINE, keeping friends and chat history." },
    stageSet: (n) => `Oversight set to "${n}"`, stageNow: "Current stage", stageCur: "Selected",
    addedNotice: (n) => `"${n}" was added as a friend (parent notified)`, addedToast: "Friend added. Your parent has been notified",
    noticesLabel: "Notifications (junior high and up)", groupsHidden: "From junior high, parents can't see group chats.", reportConfirm: "Your parent has been shown this chat",
    reportsLabel: "Alerts from your child", reportFrom: (n) => `Shared the chat with "${n}"`, reportOpen: "View chat",
    groupsLabel: "Group chats (overview)", groupsNote: "Parents can read large group chats. One-to-one chats stay private.", readOnly: "Read only · parents can't post",
    noDelete: "Messages can't be deleted or unsent in LINE Kids",
    meanMsg: "Why aren't you answering? I'm telling everyone",
    tourTitle: "Guided tour", tourPrev: "‹ Back", tourNext: "Next ›", tourStart: "▶ Take the guided tour", tourEnd: "End tour",
    tour: [
      ["Parent: setup", "From the parent's LINE, set the profile, link the device by QR code, add family and set time limits. Use \"Next\" on the screen."],
      ["Parent: approve requests", "A classmate and the class group have sent requests. Check who they are and tap \"Approve\"."],
      ["Child: chat", "Now your child can chat with approved friends. Send a message or a sticker. Tap your own message to see that it can't be deleted."],
      ["Parent: look in on the group", "In \"Overview\", parents can read the class group chat (read only). One-to-one chats stay private."],
      ["Child: tell a parent", "Haruto sent an upsetting message. Tap \"Tell\" at the top right, and only this chat is shared with the parent."],
      ["Parent: see the alert", "The alert is in \"Overview\". Tap \"View chat\" to read it."],
      ["Child: bedtime", "At 9 pm the app rests. Only messages to family still work."],
      ["Parent: grows with your child", "In \"Stages\", choose elementary, junior high or high school oversight. At the end, your child moves to regular LINE with friends and chat history."],
    ],
  });
  const T = STR[LANG];

  const N = {
    ja: { mama: "ママ", papa: "パパ", baba: "おばあちゃん", haruto: "はると", class3: "3年2組 なかよし", soccer: "サッカークラブ 連絡用", soccerVia: "コーチからの招待", child: "はな" },
    en: { mama: "Mom", papa: "Dad", baba: "Grandma", haruto: "Haruto", class3: "Class 3-2", soccer: "Soccer club", soccerVia: "Invite from the coach", child: "Hana" },
  }[LANG];

  const PEOPLE = {
    mama:   { name: N.mama,   emoji: "👩", color: "#ffe3ec", kind: "family",    regular: true },
    papa:   { name: N.papa,   emoji: "👨", color: "#e2ecff", kind: "family",    regular: true },
    baba:   { name: N.baba,   emoji: "👵", color: "#fff1d6", kind: "family",    regular: true },
    haruto: { name: N.haruto, emoji: "🧒", color: "#e3f7ec", kind: "classmate", regular: false },
    class3: { name: N.class3, emoji: "🏫", color: "#efe8ff", kind: "group",     regular: false, members: 6 },
  };

  const CHATS = {
    ja: {
      mama: ["学校おわったら連絡してね"], papa: ["今日のサッカーがんばれ！"], baba: ["誕生日おめでとう🎂 プレゼント届いたかな？"],
      haruto: ["あしたのじゅぎょう、なんだっけ"], class3: ["(さくら) あしたは遠足だよ！", "(けんた) おやつは300円までね", "(先生) 雨なら体育館です"],
    },
    en: {
      mama: ["Message me when school's out"], papa: ["Good luck at soccer today!"], baba: ["Happy birthday 🎂 Did the present arrive?"],
      haruto: ["What's the first class tomorrow?"], class3: ["(Sakura) Field trip tomorrow!", "(Kenta) Snacks up to 300 yen", "(Teacher) Gym if it rains"],
    },
  }[LANG];

  const REPLIES = {
    ja: {
      mama: ["了解！気をつけて帰ってきてね", "えらいね👏", "おやつは冷蔵庫にあるよ"],
      papa: ["OK！", "今日は早く帰るよ", "いいね！"],
      baba: ["まあ、うれしい。また遊びに来てね", "元気そうでよかった😊", "おばあちゃんも元気よ"],
      haruto: ["あした公園いく？", "わかった！", "宿題おわった？"],
      class3: ["(さくら) りょうかい！", "(けんた) 体操服わすれずに！", "(先生) みなさん、また明日"],
    },
    en: {
      mama: ["OK! Come home safe", "Well done 👏", "Snacks are in the fridge"],
      papa: ["OK!", "I'll be home early today", "Nice!"],
      baba: ["Oh, how lovely. Come visit again", "Glad you're well 😊", "Grandma's doing fine too"],
      haruto: ["Park tomorrow?", "Got it!", "Done your homework?"],
      class3: ["(Sakura) OK!", "(Kenta) Don't forget your gym clothes!", "(Teacher) See you all tomorrow"],
    },
  }[LANG];

  const STAMPS = ["😆", "👍", "🙏", "🎉", "😴", "🍙", "⚽", "❤️"];

  function seedChat(id) {
    const c = (CHATS[id] || []).map((t) => ({ from: "them", text: t }));
    if (id === "baba") c.push({ from: "me", stamp: "🎉" });
    if (PEOPLE[id] && PEOPLE[id].kind === "group") c.unshift({ from: "sys", text: T.groupSys });
    return c;
  }

  function baseState() {
    return {
      mode: "kid", kidTab: "talk", parentTab: "requests", view: null, pview: null, showStamps: false,
      friends: [], chats: {}, unread: {}, requests: [], pendingMine: [], log: [], reports: [],
      limitMin: 60, usedMin: 35, bedStart: 21, bedEnd: 7, bedtimeOn: true, night: false, graduated: false, seq: 0, stage: "elem", notices: [],
      setup: { done: true, step: 0, name: N.child, grade: 3, linked: false, family: { papa: true, baba: true } },
    };
  }

  // Ready-to-use state (what the site embeds).
  function readyState() {
    const s = baseState();
    s.friends = ["mama", "papa", "baba", "haruto", "class3"];
    s.friends.forEach((id) => { s.chats[id] = seedChat(id); });
    s.unread = { mama: 1, papa: 0, baba: 0, haruto: 1, class3: 2 };
    s.requests = [{ id: "r1", kind: "group", name: N.soccer, emoji: "⚽", color: "#e3f7ec", via: N.soccerVia }];
    return s;
  }

  // Before setup: nothing linked yet.
  function setupState() {
    const s = baseState();
    s.setup.done = false; s.mode = "parent"; s.usedMin = 0;
    return s;
  }

  let S = readyState();
  let tourStep = -1;
  const root = document.getElementById("app");
  let toastTimer = null;

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const person = (id) => PEOPLE[id];
  const timesUp = () => S.usedMin >= S.limitMin;
  const pad = (h) => String(h).padStart(2, "0") + ":00";
  const nowLabel = () => (S.night ? pad(S.bedStart).replace(":00", ":05") : "16:20");

  function toast(msg) {
    let t = root.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; root.querySelector(".screen").appendChild(t); }
    t.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t && t.remove(), 2600);
  }

  function lastLine(id) {
    const m = S.chats[id] || [];
    const last = m[m.length - 1];
    if (!last) return "";
    return last.stamp ? T.sticker : last.text;
  }

  function avatar(p) { return `<div class="avatar" style="background:${p.color}">${p.emoji}</div>`; }

  function addFriend(id) {
    if (S.friends.includes(id)) return;
    S.friends.push(id);
    if (!S.chats[id]) S.chats[id] = seedChat(id);
    S.unread[id] = (S.chats[id].filter((m) => m.from === "them").length) || 0;
  }

  // ---------- static chrome ----------
  function renderChrome() {
    document.documentElement.lang = LANG;
    const set = (sel, html) => { const el = root.querySelector(sel); if (el) el.innerHTML = html; };
    set(".concept-tag", T.concept);
    set('[data-mode="kid"]', T.kidMode);
    set('[data-mode="parent"]', T.parentMode);
    set(".sim-label", T.tryIt);
    set('[data-act="night"]', T.simNight);
    set('[data-act="spend"]', T.simSpend);
    set('[data-act="reset"]', T.simReset);
    set('[data-act="setupflow"]', T.simSetup);
    set('[data-act="tour"]', T.tourStart);
    const ms = root.querySelector(".mode-switch"); if (ms) ms.setAttribute("aria-label", T.modeAria);
  }

  function renderTour() {
    const box = root.querySelector(".tour");
    if (!box) return;
    if (tourStep < 0) { box.hidden = true; return; }
    const [title, text] = T.tour[tourStep];
    box.hidden = false;
    box.innerHTML = `<div class="tour-head"><span>${T.tourTitle} · ${tourStep + 1}/${T.tour.length}</span><button data-act="tourend">${T.tourEnd}</button></div>
      <h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="tour-nav"><button data-act="tourprev" ${tourStep === 0 ? "disabled" : ""}>${T.tourPrev}</button>
      <button class="primary" data-act="tournext" ${tourStep === T.tour.length - 1 ? "disabled" : ""}>${T.tourNext}</button></div>`;
  }

  // ---------- kid screens ----------
  function timeStrip() {
    const left = Math.max(0, S.limitMin - S.usedMin);
    const pct = Math.min(100, (S.usedMin / S.limitMin) * 100);
    return `<div class="time-strip ${left <= 10 ? "low" : ""}" aria-label="${T.remainingAria}">
      <span>⏱️ ${T.remaining} <b>${left}${T.min}</b></span>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <span>${S.bedtimeOn ? "🌙 " + pad(S.bedStart) : ""}</span></div>`;
  }

  function kidNotReady() {
    return `<div class="card" style="text-align:center;margin-top:40px"><div style="font-size:52px">🔗</div><h3>${T.setupKidTitle}</h3><p>${T.setupKidText}</p></div>`;
  }

  function kidTalk() {
    const rows = S.friends.map((id) => {
      const p = person(id);
      const u = S.unread[id] || 0;
      const tag = p.kind === "group" ? `<span class="badge">${T.members(p.members)}</span>` : p.regular ? `<span class="badge green">${T.family}</span>` : "";
      return `<button class="row" data-open="${id}">${avatar(p)}
        <div class="main"><div class="name">${esc(p.name)} ${tag}</div><div class="sub">${esc(lastLine(id))}</div></div>
        <div class="meta">${u ? `<span class="unread">${u}</span>` : ""}</div></button>`;
    }).join("");
    return `${timeStrip()}<div class="section-label">${T.talk}</div>${rows}`;
  }

  function kidFriends() {
    const fam = S.friends.filter((id) => person(id).kind === "family");
    const oth = S.friends.filter((id) => person(id).kind !== "family");
    const row = (id) => {
      const p = person(id);
      const sub = p.kind === "family" ? T.subFamily : p.kind === "group" ? T.subGroup : T.subFriend;
      return `<button class="row" data-open="${id}">${avatar(p)}<div class="main"><div class="name">${esc(p.name)}</div><div class="sub">${sub}</div></div></button>`;
    };
    const pend = S.pendingMine.map((r) => `<div class="row">${avatar(r)}<div class="main"><div class="name">${esc(r.name)}</div><div class="sub">${T.pendingSub}</div></div><span class="badge orange">${T.pendingLabel}</span></div>`).join("");
    return `<div class="card" style="text-align:center">
        <h3>${T.addTitle}</h3><p>${T.addLead}</p>
        <button class="btn primary full" data-go="add">${T.addBtn}</button></div>
      ${pend ? `<div class="section-label">${T.pendingLabel}</div>${pend}` : ""}
      <div class="section-label">${T.familyLabel}</div>${fam.map(row).join("")}
      ${oth.length ? `<div class="section-label">${T.othersLabel}</div>${oth.map(row).join("")}` : ""}`;
  }

  function kidSettings() {
    return `<div class="card"><h3>${T.stageNow}：${T.stageNames[S.stage]}</h3><p>${T.stageDesc[S.stage]}</p></div>
      <div class="card"><h3>${T.aboutTitle}</h3><p>${T.aboutText}</p></div>
      <div class="card"><h3>${T.todayTitle}</h3>
        <div class="stat-grid"><div class="stat"><b>${S.usedMin}${T.min}</b><span>${T.usedToday}</span></div>
        <div class="stat"><b>${S.limitMin}${T.min}</b><span>${T.dailyLimit}</span></div></div></div>
      <div class="card"><h3>${T.helpTitle}</h3><p>${T.helpText}</p></div>`;
  }

  function kidAdd() {
    return `<div class="card" style="text-align:center"><h3>${T.qrTitle}</h3><p>${T.qrText}</p><div class="qr" aria-hidden="true"></div></div>
      <div class="card"><h3>${T.nameTitle}</h3>
        <label class="field">${T.nameLabel}<input type="text" id="addName" maxlength="16" placeholder="${T.namePh}"></label>
        <button class="btn primary full" data-act="request">${T.requestBtn}</button></div>`;
  }

  function chatHTML(id, readOnly) {
    return (S.chats[id] || []).map((m, i) => {
      if (m.from === "sys") return `<div class="sys">${esc(m.text)}</div>`;
      const tap = !readOnly && m.from === "me" ? ` data-mine="${i}"` : "";
      if (m.stamp) return `<div class="msg stamp ${m.from}"${tap}>${m.stamp}</div>`;
      return `<div class="msg ${m.from}${m.mean ? " mean" : ""}"${tap}>${esc(m.text)}</div>`;
    }).join("");
  }

  // ---------- parent screens ----------
  function parentSetup() {
    const st = S.setup;
    const head = st.step > 0 ? `<div class="section-label">${T.setupStep(st.step)}</div>` : "";
    if (st.step === 0) return `<div class="card" style="text-align:center;margin-top:24px"><div style="font-size:52px">💬</div><h3>${T.setupTitle}</h3><p>${T.setupWelcome}</p>
      <button class="btn primary full" data-act="setupnext">${T.setupStart}</button></div>`;
    if (st.step === 1) {
      let opts = ""; for (let g = 1; g <= 6; g++) opts += `<option value="${g}" ${g === st.grade ? "selected" : ""}>${T.gradeOpt(g)}</option>`;
      return `${head}<div class="card"><h3>${T.profTitle}</h3>
        <label class="field">${T.profName}<input type="text" id="childName" maxlength="12" value="${esc(st.name)}"></label>
        <label class="field">${T.profGrade}<select id="childGrade">${opts}</select></label><p>${T.profNote}</p>
        <button class="btn primary full" data-act="setupnext">${T.next}</button></div>`;
    }
    if (st.step === 2) return `${head}<div class="card" style="text-align:center"><h3>${T.linkTitle}</h3><p>${T.linkText}</p><div class="qr" aria-hidden="true"></div>
      ${st.linked ? `<p style="color:var(--green-dark);font-weight:700">${T.linked}</p><button class="btn primary full" data-act="setupnext">${T.next}</button>`
                  : `<button class="btn primary full" data-act="link">${T.linkBtn}</button>`}</div>`;
    if (st.step === 3) {
      const row = (id, you) => { const p = person(id); return `<label class="row check-row">${avatar(p)}<div class="main"><div class="name">${esc(p.name)} ${you ? `<span class="badge">${T.famYou}</span>` : ""}</div><div class="sub">${T.regularLine}</div></div>
        <input type="checkbox" ${you ? "checked disabled" : `data-fam="${id}" ${st.family[id] ? "checked" : ""}`}></label>`; };
      return `${head}<div class="card"><h3>${T.famTitle}</h3><p>${T.famText}</p></div>${row("mama", true)}${row("papa")}${row("baba")}
        <div style="padding:10px 14px"><button class="btn primary full" data-act="setupnext">${T.next}</button></div>`;
    }
    return `${head}<div class="card"><h3>${T.timeTitle}</h3>
        <label class="field">${T.limitLabel} <output id="limitOut">${S.limitMin}${T.min}</output>
          <input type="range" id="limit" min="15" max="180" step="15" value="${S.limitMin}"></label>
        <div class="time-pair"><select id="bedStart" aria-label="${T.bedStartAria}">${hourOptions(S.bedStart)}</select><span>–</span>
          <select id="bedEnd" aria-label="${T.bedEndAria}">${hourOptions(S.bedEnd)}</select></div>
        <p style="margin-top:10px">${T.bedNote}</p>
        <button class="btn primary full" data-act="setupdone">${T.finish}</button></div>`;
  }

  function parentLog() {
    if (!S.log.length) return "";
    return `<div class="section-label">${T.logLabel}</div>` + S.log.slice().reverse().map((l) => `<div class="row"><div class="main"><div class="sub">${esc(l)}</div></div></div>`).join("");
  }

  function parentRequests() {
    if (!S.requests.length) return `<div class="empty">${T.noRequests}</div>${parentLog()}`;
    const cards = S.requests.map((r) => `<div class="card">
        <div class="row" style="padding:0 0 10px">${avatar(r)}<div class="main">
          <div class="name">${esc(r.name)} <span class="badge">${r.kind === "group" ? T.groupInvite : T.friendAdd}</span></div>
          <div class="sub">${esc(r.via)}</div></div></div>
        <div class="btn-row"><button class="btn ghost" data-deny="${r.id}">${T.deny}</button><button class="btn primary" data-approve="${r.id}">${T.approve}</button></div></div>`).join("");
    return `<div class="section-label">${T.requestsLabel}</div>${cards}${parentLog()}`;
  }

  function hourOptions(sel) {
    let o = "";
    for (let h = 0; h < 24; h++) o += `<option value="${h}" ${h === sel ? "selected" : ""}>${pad(h)}</option>`;
    return o;
  }

  function parentTime() {
    return `<div class="card"><h3>${T.limitTitle}</h3>
        <label class="field">${T.limitLabel} <output id="limitOut">${S.limitMin}${T.min}</output>
          <input type="range" id="limit" min="15" max="180" step="15" value="${S.limitMin}"></label>
        <p>${T.limitNote}</p></div>
      <div class="card"><h3>${T.bedTitle}</h3>
        <div class="switch-row"><span>${T.bedSwitch}</span><input type="checkbox" id="bedOn" ${S.bedtimeOn ? "checked" : ""}></div>
        <div class="time-pair"><select id="bedStart" aria-label="${T.bedStartAria}">${hourOptions(S.bedStart)}</select><span>–</span>
          <select id="bedEnd" aria-label="${T.bedEndAria}">${hourOptions(S.bedEnd)}</select></div>
        <p style="margin-top:10px">${T.bedNote}</p></div>`;
  }

  function parentWatch() {
    const reports = S.reports.slice().reverse().map((r) => { const p = person(r.id); return `<div class="card alert">
        <div class="row" style="padding:0 0 8px">${avatar(p)}<div class="main"><div class="name">${T.reportFrom(esc(p.name))}</div><div class="sub">${esc(r.preview)}</div></div></div>
        <button class="btn primary full" data-pview="${r.id}">${T.reportOpen}</button></div>`; }).join("");
    const groups = S.friends.filter((id) => person(id).kind === "group").map((id) => { const p = person(id);
      return `<button class="row" data-pview="${id}">${avatar(p)}<div class="main"><div class="name">${esc(p.name)} <span class="badge">${T.members(p.members)}</span></div><div class="sub">${esc(lastLine(id))}</div></div><span class="badge green">›</span></button>`; }).join("");
    const friends = S.friends.map((id) => { const p = person(id); return `<div class="row">${avatar(p)}<div class="main"><div class="name">${esc(p.name)}</div><div class="sub">${p.kind === "family" ? T.kindFamily : p.kind === "group" ? T.kindGroup : T.kindFriend}</div></div></div>`; }).join("");
    return `${reports ? `<div class="section-label">${T.reportsLabel}</div>${reports}` : ""}
      <div class="card"><h3>${T.watchTitle}</h3><div class="stat-grid">
        <div class="stat"><b>${S.usedMin}${T.min}</b><span>${T.watchUsed(S.limitMin)}</span></div>
        <div class="stat"><b>${S.friends.length}</b><span>${T.watchConn}</span></div></div></div>
      ${S.stage === "elem" ? (groups ? `<div class="section-label">${T.groupsLabel}</div>${groups}<p class="note">${T.groupsNote}</p>` : "") : `<p class="note" style="padding-top:10px">${T.groupsHidden}</p>`}
      ${S.notices.length ? `<div class="section-label">${T.noticesLabel}</div>` + S.notices.slice().reverse().map((n) => `<div class="row"><div class="main"><div class="sub">${esc(n)}</div></div></div>`).join("") : ""}
      <div class="card"><h3>${T.privacyTitle}</h3><p>${T.privacyText}</p></div>
      <div class="section-label">${T.connLabel}</div>${friends}`;
  }

  function parentGraduate() {
    const card = (k) => `<button class="row stage-row ${S.stage === k ? "on" : ""}" data-stage="${k}">
        <div class="stage-dot">${S.stage === k ? "●" : "○"}</div>
        <div class="main"><div class="name">${T.stageNames[k]} ${S.stage === k ? `<span class="badge green">${T.stageCur}</span>` : ""}</div><div class="sub">${T.stageDesc[k]}</div></div></button>`;
    const done = S.stage === "grad" ? `<div class="card" style="text-align:center"><div style="font-size:44px">🎓</div><h3>${T.gradDoneTitle}</h3><p>${T.gradDoneText}</p></div>` : "";
    return `<div class="card"><h3>${T.stagesTitle}</h3><p>${T.stagesLead}</p></div>
      ${["elem", "jhs", "hs", "grad"].map(card).join("")}${done}`;
  }

  // ---------- layout ----------
  function tabbar(items, cur, attr) {
    return `<nav class="tabbar">${items.map(([k, i, l]) => `<button data-${attr}="${k}" class="${k === cur ? "on" : ""}"><span class="ico">${i}</span>${l}</button>`).join("")}</nav>`;
  }

  function render() {
    const kid = S.mode === "kid";
    let title = "", back = false, body = "", tabs = "", composer = "", right = "", overlay = "";

    if (kid && !S.setup.done) {
      title = T.appPill; body = kidNotReady();
    } else if (kid) {
      if (S.view && S.view.type === "chat") {
        const id = S.view.id, p = person(id); back = true; title = esc(p.name);
        right = p.regular ? `<span class="badge green">${T.regularLine}</span>`
              : p.kind === "group" ? `<span class="badge">👀 ${T.groupSeen}</span>`
              : `<button class="icon-btn report" data-act="report">🚩 ${T.reportBtn}</button>`;
        body = `<div class="chat" id="chatBody">${chatHTML(id, false)}</div>`;
        composer = (S.showStamps ? `<div class="stamp-tray">${STAMPS.map((s) => `<button data-stamp="${s}">${s}</button>`).join("")}<p>${T.stickerTray}</p></div>` : "") +
          `<form class="composer" id="composer"><button type="button" class="stamp-btn" data-act="stamps" aria-label="${T.sticker}">😊</button>
           <input id="msgIn" autocomplete="off" placeholder="${T.msgPh}" maxlength="200"><button class="send" type="submit">${T.send}</button></form>`;
      } else if (S.view && S.view.type === "add") {
        back = true; title = T.addHeader; body = kidAdd();
      } else {
        title = { talk: T.talk, friends: T.friends, settings: T.settings }[S.kidTab];
        body = { talk: kidTalk, friends: kidFriends, settings: kidSettings }[S.kidTab]();
        tabs = tabbar([["talk", "💬", T.talk], ["friends", "👫", T.friends], ["settings", "⚙️", T.settings]], S.kidTab, "kidtab");
      }
      const allowedChat = S.view && S.view.type === "chat" && person(S.view.id).kind === "family";
      if (S.night && S.bedtimeOn && !allowedChat) {
        overlay = `<div class="overlay night"><div class="big">🌙</div><h2>${T.nightTitle}</h2>
          <p>${T.nightText(pad(S.bedEnd))}</p><button class="btn primary" data-open="mama">${T.contactMom}</button></div>`;
      } else if (timesUp() && !allowedChat) {
        overlay = `<div class="overlay timesup"><div class="big">⏰</div><h2>${T.upTitle}</h2>
          <p>${T.upText(S.limitMin)}</p><button class="btn primary" data-open="mama">${T.contactMom}</button></div>`;
      }
    } else if (!S.setup.done) {
      title = T.setupTitle; back = S.setup.step > 0; body = parentSetup();
    } else if (S.pview) {
      const p = person(S.pview); back = true; title = esc(p.name);
      right = `<span class="badge">👀</span>`;
      body = `<div class="readonly">${T.readOnly}</div><div class="chat" id="chatBody">${chatHTML(S.pview, true)}</div>`;
    } else {
      title = T.parentTitle;
      body = { requests: parentRequests, time: parentTime, watch: parentWatch, grad: parentGraduate }[S.parentTab]();
      const n = S.requests.length, a = S.reports.filter((r) => !r.seen).length;
      tabs = tabbar([["requests", "✅", T.tabApprove + (n ? ` (${n})` : "")], ["time", "⏱️", T.tabTime], ["watch", "👀", T.tabWatch + (a ? ` (${a})` : "")], ["grad", "🌱", T.tabStage]], S.parentTab, "ptab");
    }

    root.querySelector(".screen").innerHTML = `
      <div class="statusbar ${kid ? "" : "parent"}"><span>${nowLabel()}</span><span class="pill">${kid ? T.appPill : T.parentPill}</span><span>📶 🔋</span></div>
      <div class="topbar">${back ? `<button class="back" data-act="back" aria-label="${T.back}">‹</button>` : ""}<h1>${title}</h1>${right}</div>
      <div class="body">${body}</div>${composer}${tabs}${overlay}`;

    root.querySelectorAll(".mode-switch button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.mode));
    const cb = root.querySelector("#chatBody");
    if (cb) cb.parentElement.scrollTop = cb.parentElement.scrollHeight;
    bindInputs();
    renderTour();
  }

  function bindInputs() {
    const lim = root.querySelector("#limit");
    if (lim) lim.oninput = () => { S.limitMin = +lim.value; root.querySelector("#limitOut").textContent = S.limitMin + T.min; };
    const on = root.querySelector("#bedOn");
    if (on) on.onchange = () => { S.bedtimeOn = on.checked; toast(on.checked ? T.bedOn : T.bedOff); };
    const bs = root.querySelector("#bedStart"), be = root.querySelector("#bedEnd");
    if (bs) bs.onchange = () => { S.bedStart = +bs.value; toast(T.bedStartSet(pad(S.bedStart))); };
    if (be) be.onchange = () => { S.bedEnd = +be.value; toast(T.bedEndSet(pad(S.bedEnd))); };
    const cn = root.querySelector("#childName"); if (cn) cn.oninput = () => { S.setup.name = cn.value; };
    const cg = root.querySelector("#childGrade"); if (cg) cg.onchange = () => { S.setup.grade = +cg.value; };
    root.querySelectorAll("[data-fam]").forEach((c) => { c.onchange = () => { S.setup.family[c.dataset.fam] = c.checked; }; });
  }

  // ---------- actions ----------
  function openChat(id) {
    S.view = { type: "chat", id }; S.showStamps = false; S.unread[id] = 0; S.mode = "kid";
    render();
  }

  function send(msg) {
    const id = S.view.id;
    S.chats[id].push(msg);
    S.usedMin = Math.min(S.limitMin, S.usedMin + 1);
    render();
    const pool = REPLIES[id] || T.replyFriendNew;
    const reply = pool[S.seq++ % pool.length];
    setTimeout(() => {
      if (!S.chats[id]) return;
      S.chats[id].push({ from: "them", text: reply });
      if (!(S.view && S.view.id === id)) S.unread[id] = (S.unread[id] || 0) + 1;
      render();
    }, 1100);
  }

  function finishSetup() {
    S.setup.done = true;
    addFriend("mama");
    ["papa", "baba"].forEach((id) => { if (S.setup.family[id]) addFriend(id); });
    S.requests = [
      { id: "rh", kind: "friend", name: N.haruto, emoji: "🧒", color: "#e3f7ec", via: T.harutoVia, key: "haruto" },
      { id: "rc", kind: "group", name: N.class3, emoji: "🏫", color: "#efe8ff", via: T.classVia, key: "class3" },
    ];
    S.parentTab = "requests";
    toast(T.setupDone);
  }

  function sendMean() {
    addFriend("haruto");
    S.chats.haruto.push({ from: "them", text: T.meanMsg, mean: true });
    S.unread.haruto = (S.unread.haruto || 0) + 1;
  }

  // Tour: each step puts the demo in the right place; the visitor does the action.
  function applyTour(i) {
    tourStep = i;
    const ensureReady = () => {
      if (!S.setup.done) { S.setup.family = { papa: true, baba: true }; finishSetup(); }
    };
    switch (i) {
      case 0: S = setupState(); break;
      case 1: ensureReady(); S.mode = "parent"; S.pview = null; S.parentTab = "requests"; break;
      case 2: ensureReady(); S.requests.filter((r) => r.key).forEach((r) => addFriend(r.key)); S.requests = S.requests.filter((r) => !r.key);
              S.mode = "kid"; S.view = null; S.kidTab = "talk"; break;
      case 3: ensureReady(); addFriend("class3"); S.mode = "parent"; S.pview = null; S.parentTab = "watch"; break;
      case 4: ensureReady(); if (!(S.chats.haruto || []).some((m) => m.mean)) sendMean(); S.night = false; openChat("haruto"); return;
      case 5: ensureReady(); if (!S.reports.length) { if (!(S.chats.haruto || []).some((m) => m.mean)) sendMean(); S.reports.push({ id: "haruto", preview: T.meanMsg, seen: false }); }
              S.mode = "parent"; S.pview = null; S.parentTab = "watch"; break;
      case 6: ensureReady(); S.mode = "kid"; S.view = null; S.night = true; break;
      case 7: ensureReady(); S.night = false; S.mode = "parent"; S.pview = null; S.parentTab = "grad"; break;
    }
    render();
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-mine]");
    if (!t) return;
    const d = t.dataset;
    if (d.mine !== undefined) { toast(T.noDelete); return; }
    if (d.mode) { S.mode = d.mode; S.view = null; S.pview = null; render(); return; }
    if (d.kidtab) { S.kidTab = d.kidtab; render(); return; }
    if (d.ptab) { S.parentTab = d.ptab; if (d.ptab === "watch") S.reports.forEach((r) => { r.seen = true; }); render(); return; }
    if (d.open) { openChat(d.open); return; }
    if (d.pview) { S.pview = d.pview; S.reports.forEach((r) => { if (r.id === d.pview) r.seen = true; }); render(); return; }
    if (d.go === "add") { S.view = { type: "add" }; render(); return; }
    if (d.stage) {
      S.stage = d.stage; S.graduated = d.stage === "grad";
      if (d.stage === "elem") { S.limitMin = 60; S.bedtimeOn = true; S.bedStart = 21; }
      if (d.stage === "jhs") { S.limitMin = 120; S.bedtimeOn = true; S.bedStart = 22; }
      if (d.stage === "hs") { S.limitMin = 180; S.bedtimeOn = false; }
      render(); toast(T.stageSet(T.stageNames[d.stage])); return;
    }
    if (d.stamp) { S.showStamps = false; send({ from: "me", stamp: d.stamp }); return; }
    if (d.approve || d.deny) {
      const id = d.approve || d.deny;
      const r = S.requests.find((x) => x.id === id);
      S.requests = S.requests.filter((x) => x.id !== id);
      S.pendingMine = S.pendingMine.filter((x) => x.id !== id);
      if (d.approve) {
        let key = r.key;
        if (!key) {
          key = "p_" + id;
          PEOPLE[key] = { name: r.name, emoji: r.emoji, color: r.color, kind: r.kind === "group" ? "group" : "classmate", regular: false, members: 8 };
          REPLIES[key] = r.kind === "group" ? T.replyGroupNew : T.replyFriendNew;
          S.chats[key] = [{ from: "sys", text: T.approvedSys }, { from: "them", text: r.kind === "group" ? T.welcomeGroup : T.welcomeFriend }];
        }
        addFriend(key);
        S.log.push(T.approved(r.name)); toast(T.approved(r.name));
      } else {
        S.log.push(T.denied(r.name)); toast(T.denied(r.name));
      }
      render(); return;
    }
    switch (d.act) {
      case "back":
        if (S.mode === "parent" && !S.setup.done) { S.setup.step = Math.max(0, S.setup.step - 1); }
        else if (S.mode === "parent") { S.pview = null; }
        else { S.view = null; }
        render(); break;
      case "stamps": S.showStamps = !S.showStamps; render(); break;
      case "request": {
        const inp = root.querySelector("#addName");
        const name = (inp.value || "").trim() || T.defaultName;
        const r = { id: "k" + Date.now(), kind: "friend", name, emoji: "🧒", color: "#e8f4ff", via: T.reqVia };
        if (S.stage === "elem") {
          S.requests.push(r); S.pendingMine.push(r);
          S.view = null; S.kidTab = "friends"; render(); toast(T.requested);
        } else {
          const key = "p_" + r.id;
          PEOPLE[key] = { name: r.name, emoji: r.emoji, color: r.color, kind: "classmate", regular: false };
          REPLIES[key] = T.replyFriendNew;
          S.chats[key] = [{ from: "them", text: T.welcomeFriend }];
          addFriend(key); S.notices.push(T.addedNotice(r.name));
          S.view = null; S.kidTab = "friends"; render(); toast(T.addedToast);
        }
        break;
      }
      case "report": {
        const id = S.view.id; const msgs = (S.chats[id] || []).filter((m) => m.from === "them" && m.text);
        S.reports.push({ id, preview: msgs.length ? msgs[msgs.length - 1].text : "", seen: false });
        toast(T.reportConfirm); break;
      }
      case "setupnext": if (S.setup.step === 1 && !S.setup.name.trim()) S.setup.name = N.child; S.setup.step++; render(); break;
      case "link": S.setup.linked = true; render(); toast(T.linked); break;
      case "setupdone": finishSetup(); render(); break;
      case "grad": S.graduated = true; render(); break;
      case "ungrad": S.graduated = false; render(); break;
      case "night": S.night = !S.night; S.mode = "kid"; S.view = null; render(); break;
      case "spend": S.usedMin = S.limitMin; S.mode = "kid"; S.view = null; render(); break;
      case "reset": tourStep = -1; S = readyState(); render(); toast(T.resetDone); break;
      case "setupflow": tourStep = -1; S = setupState(); render(); break;
      case "tour": applyTour(0); break;
      case "tournext": if (tourStep < T.tour.length - 1) applyTour(tourStep + 1); break;
      case "tourprev": if (tourStep > 0) applyTour(tourStep - 1); break;
      case "tourend": tourStep = -1; renderTour(); break;
    }
  });

  root.addEventListener("submit", (e) => {
    if (e.target.id !== "composer") return;
    e.preventDefault();
    const inp = root.querySelector("#msgIn");
    const text = inp.value.trim();
    if (!text) return;
    send({ from: "me", text });
  });

  // ?embed=1 hides the outer captions when shown inside the guide page; #tour starts the tour.
  if (/[?&]embed=1/.test(location.search)) document.body.classList.add("embed");
  renderChrome();
  if ((location.hash || "") === "#parent") S.mode = "parent";
  if ((location.hash || "") === "#tour") applyTour(0); else render();
})();
