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
      helpTitle: "こまったときは", helpText: "いやなメッセージが来たら、トークを長おしして「おうちの人に知らせる」をえらんでね。", helpBtn: "おうちの人に知らせる",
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
      helpTitle: "If something feels wrong", helpText: "If you get a mean message, press and hold the chat and choose \"Tell my parent\".", helpBtn: "Tell my parent",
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
  const T = STR[LANG];

  const PEOPLE_BY_LANG = {
    ja: {
      mama: "ママ", papa: "パパ", baba: "おばあちゃん", haruto: "はると", class3: "3年2組 なかよし", soccer: "サッカークラブ 連絡用", soccerVia: "コーチからの招待",
    },
    en: {
      mama: "Mom", papa: "Dad", baba: "Grandma", haruto: "Haruto", class3: "Class 3-2", soccer: "Soccer club", soccerVia: "Invite from the coach",
    },
  };
  const N = PEOPLE_BY_LANG[LANG];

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
      haruto: ["あしたのじゅぎょう、なんだっけ"], class3: ["(さくら) あしたは遠足だよ！"],
    },
    en: {
      mama: ["Message me when school's out"], papa: ["Good luck at soccer today!"], baba: ["Happy birthday 🎂 Did the present arrive?"],
      haruto: ["What's the first class tomorrow?"], class3: ["(Sakura) Field trip tomorrow!"],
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

  function freshState() {
    const chats = {};
    Object.keys(CHATS).forEach((k) => { chats[k] = CHATS[k].map((t) => ({ from: "them", text: t })); });
    chats.baba.push({ from: "me", stamp: "🎉" });
    chats.class3.unshift({ from: "sys", text: T.groupSys });
    return {
      mode: "kid", kidTab: "talk", parentTab: "requests", view: null, showStamps: false,
      friends: ["mama", "papa", "baba", "haruto", "class3"],
      chats,
      unread: { mama: 1, papa: 0, baba: 0, haruto: 1, class3: 2 },
      requests: [{ id: "r1", kind: "group", name: N.soccer, emoji: "⚽", color: "#e3f7ec", via: N.soccerVia }],
      pendingMine: [], log: [],
      limitMin: 60, usedMin: 35, bedStart: 21, bedEnd: 7, bedtimeOn: true,
      night: false, graduated: false, seq: 0,
    };
  }

  let S = freshState();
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
    toastTimer = setTimeout(() => t && t.remove(), 2400);
  }

  function lastLine(id) {
    const m = S.chats[id] || [];
    const last = m[m.length - 1];
    if (!last) return "";
    return last.stamp ? T.sticker : last.text;
  }

  function avatar(p) { return `<div class="avatar" style="background:${p.color}">${p.emoji}</div>`; }

  // ---------- static chrome (captions and buttons outside the phone) ----------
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
    const ms = root.querySelector(".mode-switch"); if (ms) ms.setAttribute("aria-label", T.modeAria);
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
      <div class="section-label">${T.othersLabel}</div>${oth.map(row).join("")}`;
  }

  function kidSettings() {
    return `<div class="card"><h3>${T.aboutTitle}</h3><p>${T.aboutText}</p></div>
      <div class="card"><h3>${T.todayTitle}</h3>
        <div class="stat-grid"><div class="stat"><b>${S.usedMin}${T.min}</b><span>${T.usedToday}</span></div>
        <div class="stat"><b>${S.limitMin}${T.min}</b><span>${T.dailyLimit}</span></div></div></div>
      <div class="card"><h3>${T.helpTitle}</h3><p>${T.helpText}</p>
        <button class="btn ghost full" data-act="report">${T.helpBtn}</button></div>`;
  }

  function kidAdd() {
    return `<div class="card" style="text-align:center"><h3>${T.qrTitle}</h3><p>${T.qrText}</p><div class="qr" aria-hidden="true"></div></div>
      <div class="card"><h3>${T.nameTitle}</h3>
        <label class="field">${T.nameLabel}<input type="text" id="addName" maxlength="16" placeholder="${T.namePh}"></label>
        <button class="btn primary full" data-act="request">${T.requestBtn}</button></div>`;
  }

  function kidChat(id) {
    return (S.chats[id] || []).map((m) => {
      if (m.from === "sys") return `<div class="sys">${esc(m.text)}</div>`;
      if (m.stamp) return `<div class="msg stamp ${m.from}">${m.stamp}</div>`;
      return `<div class="msg ${m.from}">${esc(m.text)}</div>`;
    }).join("");
  }

  // ---------- parent screens ----------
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
    const friends = S.friends.map((id) => { const p = person(id); return `<div class="row">${avatar(p)}<div class="main"><div class="name">${esc(p.name)}</div><div class="sub">${p.kind === "family" ? T.kindFamily : p.kind === "group" ? T.kindGroup : T.kindFriend}</div></div></div>`; }).join("");
    return `<div class="card"><h3>${T.watchTitle}</h3><div class="stat-grid">
        <div class="stat"><b>${S.usedMin}${T.min}</b><span>${T.watchUsed(S.limitMin)}</span></div>
        <div class="stat"><b>${S.friends.length}</b><span>${T.watchConn}</span></div></div></div>
      <div class="card"><h3>${T.privacyTitle}</h3><p>${T.privacyText}</p></div>
      <div class="section-label">${T.connLabel}</div>${friends}`;
  }

  function parentGraduate() {
    if (S.graduated) return `<div class="card" style="text-align:center"><div style="font-size:48px">🎓</div><h3>${T.gradDoneTitle}</h3>
        <p>${T.gradDoneText}</p><button class="btn ghost full" data-act="ungrad">${T.undo}</button></div>`;
    return `<div class="card"><h3>${T.gradTitle}</h3><p>${T.gradText}</p>
        <button class="btn primary full" data-act="grad">${T.gradBtn}</button></div>`;
  }

  // ---------- layout ----------
  function tabbar(items, cur, attr) {
    return `<nav class="tabbar">${items.map(([k, i, l]) => `<button data-${attr}="${k}" class="${k === cur ? "on" : ""}"><span class="ico">${i}</span>${l}</button>`).join("")}</nav>`;
  }

  function render() {
    const kid = S.mode === "kid";
    let title = "", back = false, body = "", tabs = "", composer = "", right = "", overlay = "";

    if (kid) {
      if (S.view && S.view.type === "chat") {
        const p = person(S.view.id); back = true; title = esc(p.name);
        right = p.regular ? `<span class="badge green">${T.regularLine}</span>` : "";
        body = `<div class="chat" id="chatBody">${kidChat(S.view.id)}</div>`;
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
    } else {
      title = T.parentTitle;
      body = { requests: parentRequests, time: parentTime, watch: parentWatch, grad: parentGraduate }[S.parentTab]();
      const n = S.requests.length;
      tabs = tabbar([["requests", "✅", T.tabApprove + (n ? ` (${n})` : "")], ["time", "⏱️", T.tabTime], ["watch", "👀", T.tabWatch], ["grad", "🎓", T.tabGrad]], S.parentTab, "ptab");
    }

    root.querySelector(".screen").innerHTML = `
      <div class="statusbar ${kid ? "" : "parent"}"><span>${nowLabel()}</span><span class="pill">${kid ? T.appPill : T.parentPill}</span><span>📶 🔋</span></div>
      <div class="topbar">${back ? `<button class="back" data-act="back" aria-label="${T.back}">‹</button>` : ""}<h1>${title}</h1>${right}</div>
      <div class="body">${body}</div>${composer}${tabs}${overlay}`;

    root.querySelectorAll(".mode-switch button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.mode));
    const cb = root.querySelector("#chatBody");
    if (cb) cb.parentElement.scrollTop = cb.parentElement.scrollHeight;
    bindParentInputs();
  }

  function bindParentInputs() {
    const lim = root.querySelector("#limit");
    if (lim) lim.oninput = () => { S.limitMin = +lim.value; root.querySelector("#limitOut").textContent = S.limitMin + T.min; };
    const on = root.querySelector("#bedOn");
    if (on) on.onchange = () => { S.bedtimeOn = on.checked; toast(on.checked ? T.bedOn : T.bedOff); };
    const bs = root.querySelector("#bedStart"), be = root.querySelector("#bedEnd");
    if (bs) bs.onchange = () => { S.bedStart = +bs.value; toast(T.bedStartSet(pad(S.bedStart))); };
    if (be) be.onchange = () => { S.bedEnd = +be.value; toast(T.bedEndSet(pad(S.bedEnd))); };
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
    const pool = REPLIES[id];
    const reply = pool[S.seq++ % pool.length];
    setTimeout(() => {
      S.chats[id].push({ from: "them", text: reply });
      if (!(S.view && S.view.id === id)) S.unread[id] = (S.unread[id] || 0) + 1;
      render();
    }, 1100);
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const d = t.dataset;
    if (d.mode) { S.mode = d.mode; S.view = null; render(); return; }
    if (d.kidtab) { S.kidTab = d.kidtab; render(); return; }
    if (d.ptab) { S.parentTab = d.ptab; render(); return; }
    if (d.open) { openChat(d.open); return; }
    if (d.go === "add") { S.view = { type: "add" }; render(); return; }
    if (d.stamp) { S.showStamps = false; send({ from: "me", stamp: d.stamp }); return; }
    if (d.approve || d.deny) {
      const id = d.approve || d.deny;
      const r = S.requests.find((x) => x.id === id);
      S.requests = S.requests.filter((x) => x.id !== id);
      S.pendingMine = S.pendingMine.filter((x) => x.id !== id);
      if (d.approve) {
        const key = "p_" + id;
        PEOPLE[key] = { name: r.name, emoji: r.emoji, color: r.color, kind: r.kind === "group" ? "group" : "classmate", regular: false, members: 8 };
        REPLIES[key] = r.kind === "group" ? T.replyGroupNew : T.replyFriendNew;
        S.friends.push(key);
        S.chats[key] = [{ from: "sys", text: T.approvedSys }, { from: "them", text: r.kind === "group" ? T.welcomeGroup : T.welcomeFriend }];
        S.unread[key] = 1;
        S.log.push(T.approved(r.name)); toast(T.approved(r.name));
      } else {
        S.log.push(T.denied(r.name)); toast(T.denied(r.name));
      }
      render(); return;
    }
    switch (d.act) {
      case "back": S.view = null; render(); break;
      case "stamps": S.showStamps = !S.showStamps; render(); break;
      case "request": {
        const inp = root.querySelector("#addName");
        const name = (inp.value || "").trim() || T.defaultName;
        const r = { id: "k" + Date.now(), kind: "friend", name, emoji: "🧒", color: "#e8f4ff", via: T.reqVia };
        S.requests.push(r); S.pendingMine.push(r);
        S.view = null; S.kidTab = "friends"; render();
        toast(T.requested);
        break;
      }
      case "report": toast(T.reported); break;
      case "grad": S.graduated = true; render(); break;
      case "ungrad": S.graduated = false; render(); break;
      case "night": S.night = !S.night; S.mode = "kid"; S.view = null; render(); break;
      case "spend": S.usedMin = S.limitMin; S.mode = "kid"; S.view = null; render(); break;
      case "reset": S = freshState(); render(); toast(T.resetDone); break;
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

  // ?embed=1 hides the outer captions when shown inside the guide page
  if (/[?&]embed=1/.test(location.search)) document.body.classList.add("embed");
  if ((location.hash || "") === "#parent") S.mode = "parent";
  renderChrome();
  render();
})();
