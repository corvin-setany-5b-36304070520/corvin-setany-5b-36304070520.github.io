(function(){
  "use strict";

  var LANGS = ["hu", "en", "zh"];
  var HTML_LANG = { hu: "hu", en: "en", zh: "zh-Hans" };

  var SHOTS = [
    {f:"nappali-1", hu:"Nappali a teraszajtóval", en:"Living room with the terrace door", zh:"客厅与露台门"},
    {f:"nappali-2", hu:"Nappali, étkező, előszoba és konyha egy térben", en:"Living room, dining area, hall and kitchen in one space", zh:"客厅、餐厅、门厅与厨房连为一体"},
    {f:"nappali-3", hu:"Sarokkanapé a nappaliban", en:"Corner sofa in the living room", zh:"客厅转角沙发"},
    {f:"nappali-4", hu:"Dohányzóasztal a nappaliban", en:"Coffee table in the living room", zh:"客厅茶几"},
    {f:"eloszoba-1", hu:"Előszoba tükrös beépített szekrénnyel", en:"Entrance hall with a mirrored fitted wardrobe", zh:"门厅，带镜面嵌入式衣柜"},
    {f:"konyha-1", hu:"Konyha az étkező felől", en:"The kitchen seen from the dining area", zh:"从餐厅望向厨房"},
    {f:"konyha-2", hu:"Kétoldalas konyha páraelszívóval és mikrohullámú sütővel", en:"Two sided kitchen with extractor hood and microwave", zh:"双排厨房，配抽油烟机和微波炉"},
    {f:"konyha-3", hu:"AEG sütő és főzőlap", en:"AEG oven and hob", zh:"AEG 烤箱与灶台"},
    {f:"konyha-4", hu:"Mosogató a konyhában", en:"The kitchen sink", zh:"厨房水槽"},
    {f:"szoba-1", hu:"Hálószoba nagy ablakokkal", en:"Bedroom with large windows", zh:"带大窗的卧室"},
    {f:"szoba-2", hu:"Hálószoba tükrös gardróbszekrénnyel", en:"Bedroom with a mirrored wardrobe", zh:"卧室，带镜面衣柜"},
    {f:"szoba-3", hu:"Beépített szekrénysor és komód a hálóban", en:"Fitted wardrobe wall and chest of drawers in the bedroom", zh:"卧室内的嵌入式柜墙与五斗柜"},
    {f:"szoba-4", hu:"Franciaágy a hálóban", en:"Double bed in the bedroom", zh:"卧室双人床"},
    {f:"szoba-5", hu:"Függőlámpa a hálóban", en:"Pendant light in the bedroom", zh:"卧室吊灯"},
    {f:"furdo-1", hu:"Kádas fürdőszoba zuhanyfallal", en:"Bathroom with tub and shower screen", zh:"带浴缸和淋浴屏的浴室"},
    {f:"furdo-2", hu:"Masszázskád, mosdó és tükör", en:"Whirlpool bath, washbasin and mirror", zh:"按摩浴缸、洗手盆与镜子"},
    {f:"wc-1", hu:"Külön WC kézmosóval", en:"Separate WC with washbasin", zh:"独立卫生间，带洗手盆"},
    {f:"terasz-1", hu:"A terasz, 11,09 m², bútorozva", en:"The terrace, 11.09 m², furnished", zh:"露台，11.09 平方米，已布置家具"},
    {f:"terasz-2", hu:"A terasz végigfut a lakás kertre néző oldalán", en:"The terrace runs along the garden side of the flat", zh:"露台沿公寓朝花园一侧延伸"},
    {f:"terasz-3", hu:"A terasz a klímaburkolattal", en:"The terrace with the air conditioning enclosure", zh:"露台与空调外机罩"},
    {f:"wpc-1", hu:"Gondozásmentes teraszburkolat", en:"Maintenance free terrace decking", zh:"免维护露台地板"},
    {f:"kert-1", hu:"A belső kert a teraszról", en:"The inner garden from the terrace", zh:"从露台望向内部花园"},
    {f:"kert-2", hu:"A belső kert tavasszal", en:"The inner garden in spring", zh:"春天的内部花园"},
    {f:"haz-1", hu:"Tágas lift, küszöb nélkül a lakásajtóig", en:"A spacious lift, step free to the door", zh:"宽敞电梯，无门槛直达家门"},
    {f:"haz-2", hu:"Két lift szolgálja az épületet", en:"Two lifts serve the building", zh:"楼内设两部电梯"},
    {f:"haz-3", hu:"Park Residence, a ház előtere", en:"Park Residence, the building lobby", zh:"Park Residence 大楼门厅"},
    {f:"haz-5", hu:"Az előtér az utca felől", en:"The lobby from the street side", zh:"从街道一侧看门厅"},
    {f:"haz-4", hu:"A ház a sétány felől, kávézókkal", en:"The building from the promenade, with cafés", zh:"从步行街看大楼，楼下有咖啡馆"},
    {f:"setany-1", hu:"A Corvin sétány üzletekkel, száz méterre", en:"Corvin Promenade with its shops, a hundred metres away", zh:"百米外的科尔文步行街及商铺"},
    {f:"setany-2", hu:"Fasor a sétányon", en:"The tree lined promenade", zh:"林荫步行街"},
    {f:"setany-6", hu:"A sétány a ház előtt", en:"The promenade in front of the building", zh:"大楼前的步行街"},
    {f:"setany-7", hu:"Üzletek és kerékpártárolók a sétányon", en:"Shops and bike racks on the promenade", zh:"步行街上的商铺与自行车停放架"},
    {f:"setany-4", hu:"A negyed utcái", en:"The streets of the quarter", zh:"街区街道"},
    {f:"setany-3", hu:"Falfestmény a szomszéd utcában", en:"A mural in the next street", zh:"邻街的壁画"},
    {f:"setany-5", hu:"Séta a Corvin negyedben", en:"A walk in the Corvin quarter", zh:"漫步科尔文街区"},
    {f:"setany-8", hu:"A környék régi és új házai", en:"The old and new buildings of the area", zh:"周边的新旧建筑"}
  ];

  /* a magazinrács képei: [SHOTS index, méretosztály] */
  var MOSAIC = [
    [1,"s1"], [17,"s2"],
    [6,"s3"], [10,"s3"], [15,"s3"],
    [22,"s4"], [28,"s4"],
    [11,"s3"], [25,"s3"], [29,"s3"]
  ];

  var PLANS = [
    {f:"alaprajz-most", hu:"Ma: egy tágas háló a két szoba összenyitásával", en:"Today: one generous bedroom, two rooms joined", zh:"现状：两间卧室打通为一间"},
    {f:"alaprajz-terv", hu:"Két hálóval: a válaszfal visszaépítésével", en:"With two bedrooms: the partition rebuilt", zh:"两间卧室：重建隔墙"}
  ];

  var MAIL_USER = "balazs.csaba";
  var MAIL_HOST = "gmail.com";
  function mailAddress(){ return MAIL_USER + "@" + MAIL_HOST; }

  var lang = "hu";

  function track(name, params){
    try { if (typeof window.fbq === "function") window.fbq("track", name, params || {}); } catch(e){}
  }

  /* magazinrács --------------------------------------------------- */
  var mosaic = document.getElementById("mosaic");
  MOSAIC.forEach(function(m){
    var i = m[0], s = SHOTS[i];
    var fig = document.createElement("figure");
    fig.className = m[1];
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-i", String(i));
    var img = document.createElement("img");
    img.src = "img/" + s.f + ".jpg";
    img.srcset = "img/" + s.f + "-sm.jpg 800w, img/" + s.f + ".jpg 1600w";
    img.sizes = (m[1] === "s1") ? "(max-width: 760px) 92vw, 800px" : "(max-width: 760px) 46vw, 600px";
    img.alt = s.hu;
    img.setAttribute("data-shotalt", String(i));
    img.loading = "lazy";
    img.decoding = "async";
    btn.appendChild(img);
    var n = document.createElement("span");
    n.className = "n";
    n.textContent = String(i + 1);
    fig.appendChild(btn);
    fig.appendChild(n);
    mosaic.appendChild(fig);
  });

  /* nyelv --------------------------------------------------------- */
  var ALL_LABEL = {
    hu: "Mind a " + SHOTS.length + " kép",
    en: "All " + SHOTS.length + " photos",
    zh: "全部 " + SHOTS.length + " 张照片"
  };

  function setLang(next){
    if (LANGS.indexOf(next) < 0) next = "hu";
    lang = next;
    document.documentElement.setAttribute("lang", HTML_LANG[next]);
    var nodes = document.querySelectorAll("[data-hu]");
    for (var i = 0; i < nodes.length; i++){
      var v = nodes[i].getAttribute("data-" + next);
      if (v !== null) nodes[i].textContent = v;
    }
    var ta = document.getElementById("f-msg");
    ta.placeholder = ta.getAttribute("data-ph-" + next) || "";
    var alts = document.querySelectorAll("[data-shotalt]");
    for (var j = 0; j < alts.length; j++){
      alts[j].alt = SHOTS[+alts[j].getAttribute("data-shotalt")][next];
    }
    document.getElementById("allphotos-t").textContent = ALL_LABEL[next];
    LANGS.forEach(function(l){
      document.getElementById("lang-" + l).setAttribute("aria-pressed", String(l === next));
    });
    try { history.replaceState(null, "", next === "hu" ? location.pathname + location.hash : "?lang=" + next + location.hash); } catch(e){}
    drawPrices();
    if (openList) showCap();
  }
  LANGS.forEach(function(l){
    document.getElementById("lang-" + l).addEventListener("click", function(){ setLang(l); });
  });

  /* nagyító ------------------------------------------------------- */
  var lb = document.getElementById("lb");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var openList = null;
  var open = -1;
  var lastFocus = null;

  function showCap(){
    if (!openList) return;
    lbCap.textContent = (open + 1) + " / " + openList.length + "   " + openList[open][lang];
  }
  function openAt(list, i){
    openList = list;
    open = (i + list.length) % list.length;
    lbImg.src = "img/" + list[open].f + ".jpg";
    lbImg.alt = list[open][lang];
    showCap();
    lb.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-x").focus();
  }
  function closeLb(){
    openList = null;
    open = -1;
    lb.removeAttribute("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  mosaic.addEventListener("click", function(e){
    var t = e.target.closest ? e.target.closest("button[data-i]") : null;
    if (!t) return;
    lastFocus = t;
    openAt(SHOTS, +t.getAttribute("data-i"));
  });
  document.getElementById("allphotos").addEventListener("click", function(e){
    lastFocus = e.currentTarget;
    openAt(SHOTS, 0);
  });
  var planImgs = document.querySelectorAll("[data-plan]");
  for (var p = 0; p < planImgs.length; p++){
    planImgs[p].addEventListener("click", function(e){
      lastFocus = e.currentTarget;
      openAt(PLANS, +e.currentTarget.getAttribute("data-plan"));
    });
  }
  document.getElementById("lb-x").addEventListener("click", closeLb);
  document.getElementById("lb-prev").addEventListener("click", function(){ if (openList) openAt(openList, open - 1); });
  document.getElementById("lb-next").addEventListener("click", function(){ if (openList) openAt(openList, open + 1); });
  lb.addEventListener("click", function(e){ if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function(e){
    if (!openList) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") openAt(openList, open + 1);
    else if (e.key === "ArrowLeft") openAt(openList, open - 1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function(e){ tx = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", function(e){
    if (tx === null || !openList) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) openAt(openList, open + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* hero videó ---------------------------------------------------- */
  /* menü (mobil) --------------------------------------------------- */
  var mb = document.getElementById("menubtn"), nav = document.getElementById("mainnav");
  function setMenu(o){ nav.classList.toggle("open", o); mb.setAttribute("aria-expanded", String(o)); }
  mb.addEventListener("click", function(){ setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function(e){ if (e.target.closest("a")) setMenu(false); });

  /* hero videó: csak széles kijelzőn és nem adattakarékos módban --- */
  var hv = document.getElementById("herovid");
  var conn = navigator.connection || {};
  var wide = window.matchMedia && window.matchMedia("(min-width: 761px)").matches;
  if (hv && (!wide || conn.saveData)) { hv.parentNode.removeChild(hv); hv = null; }
  if (hv) {
    hv.src = hv.getAttribute("data-src");
    hv.addEventListener("playing", function(){ hv.classList.add("on"); });
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      hv.removeAttribute("autoplay");
      hv.pause();
    } else {
      var play = function(){ var pr = hv.play(); if (pr && pr.catch) pr.catch(function(){}); };
      play();
      document.addEventListener("visibilitychange", function(){
        if (document.hidden) hv.pause(); else play();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function(ent){
          ent.forEach(function(en){ if (en.isIntersecting) play(); else hv.pause(); });
        }, {threshold: 0.05}).observe(hv);
      }
    }
  }

  /* YouTube beágyazás kattintásra --------------------------------- */
  var YT_ID = "0qIZ1gq6-OM";
  var YT_HL = { hu: "&hl=hu", en: "&hl=en&cc_lang_pref=en&cc_load_policy=1", zh: "&hl=zh-CN&cc_lang_pref=zh-Hans&cc_load_policy=1" };
  var yt = document.getElementById("ytplay");
  if (yt) {
    yt.addEventListener("click", function(){
      var p = yt.parentNode;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + YT_ID + "?autoplay=1&rel=0&playsinline=1&modestbranding=1" + YT_HL[lang];
      f.title = { hu: "Videós bemutató a lakásról", en: "Video tour of the flat", zh: "公寓视频导览" }[lang];
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.setAttribute("allowfullscreen", "");
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      p.innerHTML = "";
      p.appendChild(f);
      if (hv) hv.pause();
      track("ViewContent");
    });
  }

  /* árak a sétányon: vonaldiagram, KSH ------------------------------ */
  var PRICES = [[2016, 589, 1891, 5], [2017, 763, 2468, 10], [2018, 915, 2870, 9], [2019, 982, 3018, 17], [2020, 980, 2791, 21], [2021, 1116, 3113, 29], [2022, 1395, 3565, 40], [2023, 1507, 3946, 64], [2024, 1710, 4327, 77], [2025, 1914, 4810, 78]]; /* év, ezer Ft/m², euró/m², eladások száma */
  var pc = document.getElementById("pricechart");
  function grp(n, sep){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
  function drawPrices(){
    if (!pc) return;
    var eur = lang === "en", k = eur ? 2 : 1, sep = lang === "hu" ? "\u00a0" : ",";
    var W = Math.max(280, pc.clientWidth), H = Math.round(Math.min(380, Math.max(230, W * .48)));
    var L = 46, R = 26, T = 28, B = 28, max = eur ? 5000 : 2000, step = eur ? 1000 : 500, n = PRICES.length;
    var x = function(i){ return L + (W - L - R) * i / (n - 1); }, y = function(v){ return T + (H - T - B) * (1 - v / max); };
    var s = "", i, v;
    for (v = 0; v <= max; v += step) s += '<line x1="' + L + '" x2="' + W + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#DCD5C8"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + grp(v, sep) + '</text>';
    var pts = PRICES.map(function(p, j){ return x(j) + "," + y(p[k]); }).join(" ");
    s += '<polyline points="' + pts + '" fill="none" stroke="#2F4A3A" stroke-width="2.5" stroke-linejoin="round"/><line class="cross" y1="' + T + '" y2="' + (H - B) + '" stroke="#857E73" stroke-dasharray="3 3" visibility="hidden"/>';
    for (i = 0; i < n; i++){
      s += '<circle cx="' + x(i) + '" cy="' + y(PRICES[i][k]) + '" r="5" fill="#2F4A3A" stroke="#FBF9F4" stroke-width="2"/>';
      if (W > 520 || i % 3 === 0) s += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + PRICES[i][0] + '</text>';
    }
    var lab = function(j){ return (eur ? "\u20ac" : "") + grp(PRICES[j][k], sep); };
    s += '<text class="v" x="' + (x(0) + 4) + '" y="' + (y(PRICES[0][k]) + 24) + '" text-anchor="start">' + lab(0) + '</text><text class="v" x="' + (x(n - 1) + 8) + '" y="' + (y(PRICES[n - 1][k]) - 13) + '" text-anchor="end">' + lab(n - 1) + '</text>';
    var aria = { hu: "Az átlagos négyzetméterár 589 ezer forintról 1914 ezer forintra nőtt 2016 és 2025 között.", en: "The average price per square metre rose from 1,891 to 4,810 euros between 2016 and 2025.", zh: "2016年至2025年，每平方米均价从58.9万福林升至191.4万福林。" }[lang];
    pc.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + aria + '">' + s + '</svg><div class="ptip"></div>';
    var svg = pc.firstChild, tip = pc.lastChild, cross = svg.querySelector(".cross");
    svg.addEventListener("pointermove", function(e){
      var r = svg.getBoundingClientRect(), j = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width * W - L) / (W - L - R) * (n - 1)))), p = PRICES[j];
      cross.setAttribute("x1", x(j)); cross.setAttribute("x2", x(j)); cross.setAttribute("visibility", "visible");
      var u = { hu: ["Ft/m²", "eladás"], en: ["HUF/m²", "sales"], zh: ["福林/㎡", "套成交"] }[lang];
      tip.innerHTML = "<b>" + p[0] + "</b><br>" + grp(p[1] * 1000, sep) + " " + u[0] + "<br>" + grp(p[2], sep) + " €/m²<br>" + p[3] + " " + u[1];
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      tip.style.left = Math.max(0, Math.min(W - tw, x(j) > W / 2 ? x(j) - tw - 14 : x(j) + 14)) + "px";
      tip.style.top = Math.max(0, Math.min(H - th - B, y(p[k]) - th / 2)) + "px"; tip.style.opacity = 1;
    });
    svg.addEventListener("pointerleave", function(){ tip.style.opacity = 0; cross.setAttribute("visibility", "hidden"); });
  }
  var pw = 0;
  window.addEventListener("resize", function(){ if (pc && pc.clientWidth !== pw){ pw = pc.clientWidth; drawPrices(); } });

  /* kapcsolat ----------------------------------------------------- */
  var MAILTXT = {
    hu: { sub: "Érdeklődés: Corvin sétány lakás", n: "Név", p: "Telefon", m: "E-mail", t: "Üzenet" },
    en: { sub: "Enquiry: Corvin Promenade flat", n: "Name", p: "Phone", m: "Email", t: "Message" },
    zh: { sub: "咨询：Corvin sétány 公寓", n: "姓名", p: "电话", m: "电子邮箱", t: "留言" }
  };
  function buildMail(){
    var L = MAILTXT[lang];
    var v = function(id){ return document.getElementById(id).value.trim() || "-"; };
    var body = L.n + ": " + v("f-name") + "\n" +
               L.p + ": " + v("f-phone") + "\n" +
               L.m + ": " + v("f-email") + "\n\n" +
               L.t + ":\n" + v("f-msg") + "\n";
    return { subject: L.sub, body: body };
  }
  function openMail(m){
    window.location.href = "mailto:" + mailAddress() +
      "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.body);
  }

  document.getElementById("mailbtn").addEventListener("click", function(e){
    e.preventDefault();
    track("Contact", { content_category: "email", content_name: "mailbtn", lang: lang });
    openMail(buildMail());
  });
  /* minden telefonos link mérve: kapcsolati gomb, mobil dokk, lábléc */
  document.addEventListener("click", function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!a) return;
    var hol = a.id ? a.id : (a.closest(".dock") ? "dock" : (a.closest("footer") ? "footer" : "tel"));
    track("Contact", { content_category: "phone", content_name: hol, lang: lang });
  });

  /* űrlap: közvetlen küldés, a levél a tulajdonoshoz érkezik */
  var HOOK = "https://hook.eu1.make.com/rfpqvv6q6dexag2x4ifvnkwd4tw13nar";
  var TXT = {
    hu: { need: "Add meg a neved és legalább egy elérhetőséget.", wait: "Küldés...", ok: "Köszönöm, megkaptam az üzeneted. Hamarosan jelentkezem.", err: "Most nem sikerült elküldeni. Hívj a +36 30 407 0520 számon, vagy koppints az „E-mail írása” gombra." },
    en: { need: "Please give your name and at least one way to reach you.", wait: "Sending...", ok: "Thank you, your message has arrived. I will get back to you soon.", err: "The message could not be sent. Please call +36 30 407 0520 or use the “Write an email” button." },
    zh: { need: "请填写姓名，并至少留下一种联系方式。", wait: "正在发送……", ok: "谢谢，您的留言已收到，我会尽快与您联系。", err: "发送失败。请致电 +36 30 407 0520，或点击“发送邮件”。" }
  };

  var sending = false;
  document.getElementById("inq").addEventListener("submit", function(e){
    e.preventDefault();
    if (sending) return;
    var form = this;
    var val = function(id){ return document.getElementById(id).value.trim(); };
    var status = document.getElementById("f-status");
    var btn = document.getElementById("f-send");
    var name = val("f-name"), phone = val("f-phone"), mail = val("f-email");
    if (!name || (!phone && !mail)) { status.textContent = TXT[lang].need; return; }
    /* csaliváltozó: ember nem látja, csak robot tölti ki */
    if (val("f-web")) { status.textContent = TXT[lang].ok; form.reset(); return; }

    sending = true;
    btn.disabled = true;
    status.textContent = TXT[lang].wait;
    var data = new URLSearchParams();
    data.set("nev", name.slice(0, 200));
    data.set("telefon", phone.slice(0, 100));
    data.set("email", mail.slice(0, 200));
    data.set("uzenet", val("f-msg").slice(0, 4000));
    data.set("nyelv", lang);
    data.set("forras", "weboldal");
    data.set("ellenor", "");
    var done = function(){ sending = false; btn.disabled = false; clearTimeout(timer); };
    var ctl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function(){ if (ctl) ctl.abort(); }, 15000);
    fetch(HOOK, { method: "POST", body: data, signal: ctl ? ctl.signal : undefined }).then(function(r){
      if (!r.ok) throw new Error("status " + r.status);
      done();
      status.textContent = TXT[lang].ok;
      form.reset();
      track("Lead", { content_category: "form", lang: lang });
    }).catch(function(){
      done();
      status.textContent = TXT[lang].err;
    });
  });

  /* indulás ------------------------------------------------------- */
  var qs = /[?&]lang=(hu|en|zh)\b/.exec(location.search);
  setLang(qs ? qs[1] : "hu");
})();
