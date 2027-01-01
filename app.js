(function () {
  var S = window.SITE || {}, P = window.PATCHES || [];
  // 언어: index.html(ko) · en/ · ja/ 의 <html lang>. 화면 글은 i18n.js, 항목 글은 patches.js 의 en/ja.
  var LANG = document.documentElement.lang || "ko", BASE = LANG === "ko" ? "" : "../";
  var D = (window.I18N || {})[LANG] || {};
  function T(k, v) { // 한국어 글이 열쇠. 번역이 없으면 한국어 그대로. {0} 자리에 v
    var t = D[k] || k;
    return v == null ? t : t.replace("{0}", v);
  }
  function L(p, k) { return (p[LANG] && p[LANG][k]) || p[k]; }
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function link(name, url, cls) {
    var a = el("a", cls, name);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    return a;
  }

  if (LANG === "ko") document.title = S.title || document.title;
  $("site-title").textContent = L(S, "title") || "";
  $("site-intro").textContent = L(S, "intro") || "";

  var sup = S.support || {};
  var has = !!sup.account;
  $("support-box").hidden = !has;
  $("support-none").hidden = has;
  if (has) {
    $("acct-bank").textContent = T(sup.bank || "");
    $("acct-no").textContent = sup.account;
    $("acct-holder").textContent = sup.holder || "";
    var won = function (n) { return "₩" + Number(n).toLocaleString("ko-KR"); };
    var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    var tossUrl = function (amt) {
      return "supertoss://send?amount=" + amt +
        "&bank=" + encodeURIComponent(sup.bank || "") +
        "&accountNo=" + String(sup.account).replace(/[^0-9]/g, "") + "&origin=qr";
    };
    var buttons = [];
    function pick(t, b, go) {
      buttons.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      $("pay-go").hidden = true; $("pay-qr").hidden = true;
      $("acct-amount").textContent = t ? won(t.amount) : T("자유");
      if (!t) return;
      b.setAttribute("aria-pressed", "true");
      if (mobile) {
        $("pay-link").href = tossUrl(t.amount);
        $("pay-link").textContent = T("토스 앱으로 {0} 보내기", won(t.amount));
        $("pay-go").hidden = false;
        if (go) location.href = tossUrl(t.amount);
      } else {
        var url = location.origin + location.pathname + "?pay=" + t.amount + "#support";
        var q = qrcode(0, "M"); q.addData(url); q.make();
        $("qr-img").innerHTML = q.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
        $("qr-amount").textContent = T("{0} 보내기", won(t.amount));
        $("pay-qr").hidden = false;
      }
    }
    (sup.tiers || []).forEach(function (t) {
      var b = el("button", "tier");
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.appendChild(el("span", "tier-name", T(t.name)));
      b.appendChild(el("span", "tier-amt", won(t.amount)));
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") === "true";
        pick(on ? null : t, b, true);
      });
      buttons.push(b);
      $("tiers").appendChild(b);
    });
    // QR 로 들어온 경우(?pay=금액): 그 금액을 고르고 토스 앱을 바로 연다.
    // 브라우저가 자동 이동을 막으면 단추가 남아 있으니 그것을 누르면 된다. 되돌아왔을 때 다시 열지는 않는다.
    var m = /[?&]pay=(\d+)/.exec(location.search);
    if (m) (sup.tiers || []).forEach(function (t, i) {
      if (String(t.amount) !== m[1]) return;
      var key = "pay-opened-" + m[1], first = true;
      try { first = !sessionStorage.getItem(key); sessionStorage.setItem(key, "1"); } catch (e) {}
      pick(t, buttons[i], mobile && first);
    });
    $("acct-copy").addEventListener("click", function () {
      var btn = this, done = function () { btn.textContent = T("복사됨"); setTimeout(function () { btn.textContent = T("복사"); }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(sup.account).then(done, function () {});
      } else {
        var r = document.createRange(); r.selectNodeContents($("acct-no"));
        var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { document.execCommand("copy"); done(); } catch (e) {}
      }
    });
  }

  // 해외 후원 창구(토스와 따로). patches.js 의 support.overseas.url 을 적으면 나온다.
  var ov = sup.overseas || {};
  if (ov.url) {
    $("ov-link").href = ov.url;
    $("ov-link").textContent = T("{0} 에서 후원하기", ov.name);
    $("ov-link").hidden = false;
    $("ov-soon").hidden = true;
  }
  $("ov-box").hidden = LANG === "ko" && !ov.url;

  // 떠 있는 후원 단추와 후원 창
  if (has) {
    var dlg = $("pay-dialog"), box = $("support-all");
    var openPay = function (e) {
      if (e) e.preventDefault();
      $("toast").hidden = true;
      if (!dlg.showModal) { location.hash = "#support"; return; }
      $("pay-slot").appendChild(box);
      if (!dlg.open) dlg.showModal();
    };
    dlg.addEventListener("close", function () { $("support-home").appendChild(box); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    $("pay-close").addEventListener("click", function () { dlg.close(); });
    $("fab").hidden = false;
    $("fab").addEventListener("click", openPay);
    $("nav-support").addEventListener("click", openPay);
    $("toast-go").addEventListener("click", openPay);
    $("toast-x").addEventListener("click", function () { $("toast").hidden = true; });
    // 패치를 받은 직후에 한 번 권한다(받기를 막지는 않는다).
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest(".card .btn.primary") : null;
      if (!a || a.id === "pay-link") return;
      var asked = false;
      try { asked = !!sessionStorage.getItem("asked"); sessionStorage.setItem("asked", "1"); } catch (x) {}
      if (!asked) setTimeout(function () { $("toast").hidden = false; }, 600);
    });
    if (/[?&]pay=\d+/.test(location.search) || location.hash === "#support") openPay();
  }

  // 이메일은 가려 적은 것을 풀어서 쓰고, 화면에는 일부만 보인다.
  var mail = "";
  try { if (S.contactCode) mail = atob(S.contactCode.split("").reverse().join("")); } catch (e) {}
  var shown = mail.replace(/^(.{2})[^@]*(@.*)$/, "$1***$2");
  if (mail) {
    var fm = $("fb-mail");
    fm.textContent = T("✉️ 이메일로 보내기 ({0})", shown);
    fm.hidden = false;
    fm.addEventListener("click", function (e) {
      e.preventDefault();
      location.href = "mailto:" + mail + "?subject=" + encodeURIComponent(T("[한글패치 제보] "));
    });
  }
  var fc = [];
  if (S.author) fc.push(T("만든 이: {0}", S.author));
  if (mail) fc.push(T("연락: {0}", shown));
  $("foot-contact").textContent = fc.join(" · ");

  function card(p) {
    var title = L(p, "title");
    var c = el("article", "card");
    if (p.image) {
      c.className = "card has-img";
      var fig = el("div", "thumb");
      var im = el("img");
      im.src = BASE + p.image; im.alt = T("{0} 화면", title); im.loading = "lazy";
      if (p.video) {
        var va = link("", L(p, "video"), "thumb-link");
        va.setAttribute("aria-label", T("{0} 소개 영상 보기", title));
        va.appendChild(im);
        va.appendChild(el("span", "play", "▶"));
        fig.appendChild(va);
      } else {
        fig.appendChild(im);
      }
      c.appendChild(fig);
      if ((p.gallery || []).length > 1) {
        var strip = el("div", "strip");
        p.gallery.forEach(function (g, i) {
          var tb = el("button", "strip-b");
          tb.type = "button";
          tb.setAttribute("aria-label", T("{0} 화면", title) + " " + (i + 1));
          tb.setAttribute("aria-pressed", i === 0 ? "true" : "false");
          var ti = el("img"); ti.src = BASE + g; ti.alt = ""; ti.loading = "lazy";
          tb.appendChild(ti);
          tb.addEventListener("click", function () {
            im.src = BASE + g;
            Array.prototype.forEach.call(strip.children, function (x) { x.setAttribute("aria-pressed", "false"); });
            tb.setAttribute("aria-pressed", "true");
          });
          strip.appendChild(tb);
        });
        c.appendChild(strip);
      }
      var body = el("div", "card-body");
      c.appendChild(body);
      var outer = c; c = body; c._outer = outer;
    }
    var head = el("div", "card-head");
    head.appendChild(el("h3", null, title));
    var st = el("span", "tag st-" + ({ "배포 중": "ok", "준비 중": "soon", "공개 예정": "soon", "작업 중": "wip" }[p.status] || "wip"), T(p.status || ""));
    head.appendChild(st);
    c.appendChild(head);

    var meta = [L(p, "platform"), p.version && T("버전 {0}", L(p, "version")), p.date].filter(Boolean).join(" · ");
    if (meta) c.appendChild(el("p", "meta", meta));
    if (p.summary) c.appendChild(el("p", null, L(p, "summary")));
    if (p.needs) c.appendChild(el("p", "needs", T("필요한 것: {0}", L(p, "needs"))));

    var files = (p.files || []).filter(function (f) { return f.url; });
    if (files.length) {
      var b = el("div", "btns");
      files.forEach(function (f) { b.appendChild(link(T(f.name), f.url === p.video ? L(p, "video") : f.url, f.plain ? "btn" : "btn primary")); });
      c.appendChild(b);
    }
    if (p.report) {
      var rp = el("p", "report");
      rp.appendChild(link(T("🐞 오류·오역 알리기"), p.report, "report-link"));
      c.appendChild(rp);
    }
    if ((p.howto || []).length || (p.notes || []).length) {
      var d = el("details");
      d.appendChild(el("summary", null, T("적용 순서와 참고")));
      if ((p.howto || []).length) {
        var ol = el("ol");
        p.howto.forEach(function (h) { ol.appendChild(el("li", null, h)); });
        d.appendChild(ol);
      }
      (p.notes || []).forEach(function (n) { d.appendChild(el("p", "muted", n)); });
      c.appendChild(d);
    }
    return c._outer || c;
  }

  var G = window.GAMES || [];
  function fill(list, items, q) {
    list.textContent = "";
    var n = 0;
    items.forEach(function (p) {
      var hay = [p.title, p.platform, p.summary, L(p, "title"), L(p, "platform"), L(p, "summary")].join(" ").toLowerCase();
      if (q && hay.indexOf(q) < 0) return;
      list.appendChild(card(p)); n++;
    });
    return n;
  }
  function draw() {
    var q = $("q").value.trim().toLowerCase();
    var n = fill($("list"), P, q);
    var g = fill($("game-list"), G, q);
    $("empty").hidden = n > 0;
    $("games").hidden = g === 0;
    $("nav-games").hidden = G.length === 0;
    var W = window.WIP || [];
    $("wip").hidden = fill($("wip-list"), W, q) === 0;
    $("nav-wip").hidden = W.length === 0;
  }
  // 한국어판에 다른 언어 브라우저로 온 사람에게 한 줄로 알려 준다(저절로 옮기지는 않는다).
  var nl = (navigator.language || "ko").slice(0, 2), hint = $("lang-hint");
  if (hint && nl !== "ko") {
    var ja = nl === "ja", ha = el("a", null, ja ? "日本語で見る" : "View this site in English");
    ha.href = ja ? "ja/" : "en/"; ha.lang = ja ? "ja" : "en";
    hint.appendChild(ha); hint.hidden = false;
  }
  $("q").addEventListener("input", draw);
  draw();
})();
