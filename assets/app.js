/* LINEキッズ（仮称）— interactive concept mockup.
   Everything runs in the browser. No data is sent anywhere. */
(function () {
  "use strict";

  const PEOPLE = {
    mama:   { name: "ママ",         emoji: "👩", color: "#ffe3ec", kind: "family",    regular: true },
    papa:   { name: "パパ",         emoji: "👨", color: "#e2ecff", kind: "family",    regular: true },
    baba:   { name: "おばあちゃん", emoji: "👵", color: "#fff1d6", kind: "family",    regular: true },
    haruto: { name: "はると",       emoji: "🧒", color: "#e3f7ec", kind: "classmate", regular: false },
    class3: { name: "3年2組 なかよし", emoji: "🏫", color: "#efe8ff", kind: "group",  regular: false, members: 6 },
  };

  const REPLIES = {
    mama:   ["了解！気をつけて帰ってきてね", "えらいね👏", "おやつは冷蔵庫にあるよ"],
    papa:   ["OK！", "今日は早く帰るよ", "いいね！"],
    baba:   ["まあ、うれしい。また遊びに来てね", "元気そうでよかった😊", "おばあちゃんも元気よ"],
    haruto: ["あした公園いく？", "わかった！", "宿題おわった？"],
    class3: ["(さくら) りょうかい！", "(けんた) 体操服わすれずに！", "(先生) みなさん、また明日"],
  };

  const STAMPS = ["😆", "👍", "🙏", "🎉", "😴", "🍙", "⚽", "❤️"];

  function freshState() {
    return {
      mode: "kid",
      kidTab: "talk",
      parentTab: "requests",
      view: null,
      showStamps: false,
      friends: ["mama", "papa", "baba", "haruto", "class3"],
      chats: {
        mama:   [{ from: "them", text: "学校おわったら連絡してね" }],
        papa:   [{ from: "them", text: "今日のサッカーがんばれ！" }],
        baba:   [{ from: "them", text: "誕生日おめでとう🎂 プレゼント届いたかな？" }, { from: "me", stamp: "🎉" }],
        haruto: [{ from: "them", text: "あしたのじゅぎょう、なんだっけ" }],
        class3: [{ from: "sys", text: "保護者が承認したグループです" }, { from: "them", text: "(さくら) あしたは遠足だよ！" }],
      },
      unread: { mama: 1, papa: 0, baba: 0, haruto: 1, class3: 2 },
      requests: [
        { id: "r1", kind: "group",  name: "サッカークラブ 連絡用", emoji: "⚽", color: "#e3f7ec", via: "コーチからの招待" },
      ],
      pendingMine: [],
      log: [],
      limitMin: 60,
      usedMin: 35,
      bedStart: 21,
      bedEnd: 7,
      bedtimeOn: true,
      night: false,
      nightOverride: false,
      graduated: false,
      seq: 0,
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
    return last.stamp ? "スタンプ" : last.text;
  }

  function avatar(p) { return `<div class="avatar" style="background:${p.color}">${p.emoji}</div>`; }

  // ---------- kid screens ----------
  function timeStrip() {
    const left = Math.max(0, S.limitMin - S.usedMin);
    const pct = Math.min(100, (S.usedMin / S.limitMin) * 100);
    const low = left <= 10;
    return `<div class="time-strip ${low ? "low" : ""}" aria-label="今日の残り時間">
      <span>⏱️ 今日のこり <b>${left}分</b></span>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <span>${S.bedtimeOn ? "🌙 " + pad(S.bedStart) : ""}</span></div>`;
  }

  function kidTalk() {
    const rows = S.friends.map((id) => {
      const p = person(id);
      const u = S.unread[id] || 0;
      const tag = p.kind === "group" ? `<span class="badge">${p.members}人</span>` : p.regular ? `<span class="badge green">家族</span>` : "";
      return `<button class="row" data-open="${id}">${avatar(p)}
        <div class="main"><div class="name">${esc(p.name)} ${tag}</div><div class="sub">${esc(lastLine(id))}</div></div>
        <div class="meta">${u ? `<span class="unread">${u}</span>` : ""}</div></button>`;
    }).join("");
    return `${timeStrip()}<div class="section-label">トーク</div>${rows}`;
  }

  function kidFriends() {
    const fam = S.friends.filter((id) => person(id).kind === "family");
    const oth = S.friends.filter((id) => person(id).kind !== "family");
    const row = (id) => {
      const p = person(id);
      const sub = p.kind === "family" ? "保護者が登録 · 通常のLINEを使っています" : p.kind === "group" ? "保護者が承認したグループ" : "保護者が承認した友だち";
      return `<button class="row" data-open="${id}">${avatar(p)}<div class="main"><div class="name">${esc(p.name)}</div><div class="sub">${sub}</div></div></button>`;
    };
    const pend = S.pendingMine.map((r) => `<div class="row">${avatar(r)}<div class="main"><div class="name">${esc(r.name)}</div><div class="sub">保護者の承認を待っています</div></div><span class="badge orange">承認待ち</span></div>`).join("");
    return `<div class="card" style="text-align:center">
        <h3>友だちを追加する</h3><p>追加には保護者の承認が必要です。承認されるとトークできるようになります。</p>
        <button class="btn primary full" data-go="add">＋ 友だち追加をリクエスト</button></div>
      ${pend ? `<div class="section-label">承認待ち</div>${pend}` : ""}
      <div class="section-label">家族</div>${fam.map(row).join("")}
      <div class="section-label">友だち・グループ</div>${oth.map(row).join("")}`;
  }

  function kidSettings() {
    return `<div class="card"><h3>このアプリについて</h3>
        <p>LINEキッズには、広告・課金・動画・ショッピング・ニュース・オープンチャットはありません。</p></div>
      <div class="card"><h3>今日の使い方</h3>
        <div class="stat-grid"><div class="stat"><b>${S.usedMin}分</b><span>今日つかった時間</span></div>
        <div class="stat"><b>${S.limitMin}分</b><span>1日の上限（保護者が設定）</span></div></div></div>
      <div class="card"><h3>こまったときは</h3>
        <p>いやなメッセージが来たら、トークを長おしして「おうちの人に知らせる」をえらんでね。</p>
        <button class="btn ghost full" data-act="report">おうちの人に知らせる</button></div>`;
  }

  function kidAdd() {
    return `<div class="card" style="text-align:center"><h3>QRコードを見せる</h3>
        <p>友だちに読み取ってもらうと、おたがいの保護者に承認のお知らせが届きます。</p><div class="qr" aria-hidden="true"></div></div>
      <div class="card"><h3>名前で申請する</h3>
        <label class="field">友だちの名前<input type="text" id="addName" maxlength="16" placeholder="例：そうた"></label>
        <button class="btn primary full" data-act="request">保護者に承認をリクエスト</button></div>`;
  }

  function kidChat(id) {
    const p = person(id);
    const msgs = (S.chats[id] || []).map((m) => {
      if (m.from === "sys") return `<div class="sys">${esc(m.text)}</div>`;
      if (m.stamp) return `<div class="msg stamp ${m.from}">${m.stamp}</div>`;
      return `<div class="msg ${m.from}">${esc(m.text)}</div>`;
    }).join("");
    return msgs;
  }

  // ---------- parent screens ----------
  function parentRequests() {
    if (!S.requests.length) return `<div class="empty">承認待ちのリクエストはありません ✅</div>${parentLog()}`;
    const cards = S.requests.map((r) => `<div class="card">
        <div class="row" style="padding:0 0 10px">${avatar(r)}<div class="main">
          <div class="name">${esc(r.name)} <span class="badge">${r.kind === "group" ? "グループ招待" : "友だち追加"}</span></div>
          <div class="sub">${esc(r.via)}</div></div></div>
        <div class="btn-row"><button class="btn ghost" data-deny="${r.id}">見送る</button><button class="btn primary" data-approve="${r.id}">承認する</button></div></div>`).join("");
    return `<div class="section-label">お子さまへのリクエスト</div>${cards}${parentLog()}`;
  }

  function parentLog() {
    if (!S.log.length) return "";
    return `<div class="section-label">これまでの対応</div>` + S.log.slice().reverse().map((l) => `<div class="row"><div class="main"><div class="sub">${esc(l)}</div></div></div>`).join("");
  }

  function hourOptions(sel) {
    let o = "";
    for (let h = 0; h < 24; h++) o += `<option value="${h}" ${h === sel ? "selected" : ""}>${pad(h)}</option>`;
    return o;
  }

  function parentTime() {
    return `<div class="card"><h3>1日の利用時間</h3>
        <label class="field">上限 <output id="limitOut">${S.limitMin}分</output>
          <input type="range" id="limit" min="15" max="180" step="15" value="${S.limitMin}"></label>
        <p>上限に達すると、家族への連絡以外は使えなくなります。</p></div>
      <div class="card"><h3>おやすみモード</h3>
        <div class="switch-row"><span>夜間は使えないようにする</span><input type="checkbox" id="bedOn" ${S.bedtimeOn ? "checked" : ""}></div>
        <div class="time-pair"><select id="bedStart" aria-label="開始">${hourOptions(S.bedStart)}</select><span>〜</span>
          <select id="bedEnd" aria-label="終了">${hourOptions(S.bedEnd)}</select></div>
        <p style="margin-top:10px">おやすみモード中も、保護者への連絡はできます。</p></div>`;
  }

  function parentWatch() {
    const friends = S.friends.map((id) => { const p = person(id); return `<div class="row">${avatar(p)}<div class="main"><div class="name">${esc(p.name)}</div><div class="sub">${p.kind === "family" ? "家族" : p.kind === "group" ? "承認済みグループ" : "承認済みの友だち"}</div></div></div>`; }).join("");
    return `<div class="card"><h3>今日のようす</h3><div class="stat-grid">
        <div class="stat"><b>${S.usedMin}分</b><span>利用時間 / 上限 ${S.limitMin}分</span></div>
        <div class="stat"><b>${S.friends.length}</b><span>つながっている相手</span></div></div></div>
      <div class="card"><h3>プライバシーについて</h3><p>保護者が見られるのは「だれとつながっているか」と利用時間です。トークの内容は、お子さまが「おうちの人に知らせる」を使ったときだけ共有されます。</p></div>
      <div class="section-label">つながっている相手</div>${friends}`;
  }

  function parentGraduate() {
    if (S.graduated) return `<div class="card" style="text-align:center"><div style="font-size:48px">🎓</div><h3>移行の準備ができました</h3>
        <p>友だち・グループ・トーク履歴はそのまま通常のLINEアカウントに引き継がれます。（モックアップのため実際の移行は行われません）</p>
        <button class="btn ghost full" data-act="ungrad">元に戻す</button></div>`;
    return `<div class="card"><h3>通常のLINEへの移行</h3>
        <p>お子さまが一定の年齢になったら、友だち・グループ・トーク履歴を引き継いだまま、通常のLINEアカウントに移行できます。移行後もしばらくは「見守り」を続けるか選べます。</p>
        <button class="btn primary full" data-act="grad">移行の準備をはじめる</button></div>`;
  }

  // ---------- layout ----------
  function render() {
    const kid = S.mode === "kid";
    let title = "", back = false, body = "", tabs = "", composer = "", right = "", overlay = "";

    if (kid) {
      if (S.view && S.view.type === "chat") {
        const p = person(S.view.id); back = true; title = esc(p.name);
        right = p.regular ? `<span class="badge green">通常のLINE</span>` : "";
        body = `<div class="chat" id="chatBody">${kidChat(S.view.id)}</div>`;
        composer = (S.showStamps ? `<div class="stamp-tray">${STAMPS.map((s) => `<button data-stamp="${s}">${s}</button>`).join("")}<p>スタンプはすべて無料です</p></div>` : "") +
          `<form class="composer" id="composer"><button type="button" class="stamp-btn" data-act="stamps" aria-label="スタンプ">😊</button>
           <input id="msgIn" autocomplete="off" placeholder="メッセージ" maxlength="200"><button class="send" type="submit">送信</button></form>`;
      } else if (S.view && S.view.type === "add") {
        back = true; title = "友だち追加"; body = kidAdd();
      } else {
        title = { talk: "トーク", friends: "友だち", settings: "せってい" }[S.kidTab];
        body = { talk: kidTalk, friends: kidFriends, settings: kidSettings }[S.kidTab]();
        tabs = tabbar([["talk", "💬", "トーク"], ["friends", "👫", "友だち"], ["settings", "⚙️", "せってい"]], S.kidTab, "kidtab");
      }
      const allowedChat = S.view && S.view.type === "chat" && person(S.view.id).kind === "family";
      if (S.night && S.bedtimeOn && !allowedChat && !S.nightOverride) {
        overlay = `<div class="overlay night"><div class="big">🌙</div><h2>おやすみの時間です</h2>
          <p>LINEキッズは ${pad(S.bedEnd)} まで休けい中。<br>おうちの人への連絡はできます。</p>
          <button class="btn primary" data-open="mama">ママに連絡する</button></div>`;
      } else if (timesUp() && !allowedChat) {
        overlay = `<div class="overlay timesup"><div class="big">⏰</div><h2>今日の時間はおしまい</h2>
          <p>1日の上限 ${S.limitMin}分 を使いました。<br>家族への連絡はできます。</p>
          <button class="btn primary" data-open="mama">ママに連絡する</button></div>`;
      }
    } else {
      title = "LINEキッズ 見守り";
      body = { requests: parentRequests, time: parentTime, watch: parentWatch, grad: parentGraduate }[S.parentTab]();
      const n = S.requests.length;
      tabs = tabbar([["requests", "✅", "承認" + (n ? ` (${n})` : "")], ["time", "⏱️", "利用時間"], ["watch", "👀", "見守り"], ["grad", "🎓", "移行"]], S.parentTab, "ptab");
    }

    root.querySelector(".screen").innerHTML = `
      <div class="statusbar ${kid ? "" : "parent"}"><span>${nowLabel()}</span><span class="pill">${kid ? "LINEキッズ" : "保護者のLINE"}</span><span>📶 🔋</span></div>
      <div class="topbar">${back ? `<button class="back" data-act="back" aria-label="もどる">‹</button>` : ""}<h1>${title}</h1>${right}</div>
      <div class="body">${body}</div>${composer}${tabs}${overlay}`;

    root.querySelectorAll(".mode-switch button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.mode));
    const cb = root.querySelector("#chatBody");
    if (cb) cb.parentElement.scrollTop = cb.parentElement.scrollHeight;
    bindParentInputs();
  }

  function tabbar(items, cur, attr) {
    return `<nav class="tabbar">${items.map(([k, i, l]) => `<button data-${attr}="${k}" class="${k === cur ? "on" : ""}"><span class="ico">${i}</span>${l}</button>`).join("")}</nav>`;
  }

  function bindParentInputs() {
    const lim = root.querySelector("#limit");
    if (lim) lim.oninput = () => { S.limitMin = +lim.value; root.querySelector("#limitOut").textContent = S.limitMin + "分"; };
    const on = root.querySelector("#bedOn");
    if (on) on.onchange = () => { S.bedtimeOn = on.checked; toast(on.checked ? "おやすみモードをオンにしました" : "おやすみモードをオフにしました"); };
    const bs = root.querySelector("#bedStart"), be = root.querySelector("#bedEnd");
    if (bs) bs.onchange = () => { S.bedStart = +bs.value; toast(`開始を ${pad(S.bedStart)} にしました`); };
    if (be) be.onchange = () => { S.bedEnd = +be.value; toast(`終了を ${pad(S.bedEnd)} にしました`); };
  }

  // ---------- actions ----------
  function openChat(id) {
    S.view = { type: "chat", id }; S.showStamps = false; S.unread[id] = 0;
    if (S.mode !== "kid") S.mode = "kid";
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
        REPLIES[key] = r.kind === "group" ? ["(コーチ) よろしくお願いします", "(コーチ) 土曜は9時集合です"] : ["よろしくね！", "あそぼう！"];
        S.friends.push(key);
        S.chats[key] = [{ from: "sys", text: "保護者が承認しました" }, { from: "them", text: r.kind === "group" ? "(コーチ) ようこそ！" : "ともだちになれたね！" }];
        S.unread[key] = 1;
        S.log.push(`「${r.name}」を承認しました`);
        toast(`「${r.name}」を承認しました`);
      } else {
        S.log.push(`「${r.name}」を見送りました`);
        toast(`「${r.name}」を見送りました`);
      }
      render(); return;
    }
    switch (d.act) {
      case "back": S.view = null; render(); break;
      case "stamps": S.showStamps = !S.showStamps; render(); break;
      case "request": {
        const inp = root.querySelector("#addName");
        const name = (inp.value || "").trim() || "そうた";
        const r = { id: "k" + Date.now(), kind: "friend", name, emoji: "🧒", color: "#e8f4ff", via: "お子さまがQRコード・名前で申請" };
        S.requests.push(r); S.pendingMine.push(r);
        S.view = null; S.kidTab = "friends"; render();
        toast("保護者に承認をリクエストしました");
        break;
      }
      case "report": toast("おうちの人に知らせました"); break;
      case "grad": S.graduated = true; render(); break;
      case "ungrad": S.graduated = false; render(); break;
      case "night": S.night = !S.night; S.mode = "kid"; S.view = null; render(); break;
      case "spend": S.usedMin = S.limitMin; S.mode = "kid"; S.view = null; render(); break;
      case "reset": S = freshState(); render(); toast("最初の状態に戻しました"); break;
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
  const start = (location.hash || "").replace("#", "");
  if (start === "parent") S.mode = "parent";
  render();
})();
