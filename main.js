(function () {
  var works = Array.isArray(window.WORKS) ? window.WORKS : [];
  var grid = document.getElementById("grid");
  var EMPTY_SLOTS = 3;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function safeUrl(u) {
    return typeof u === "string" && /^(https:\/\/|\.?\/|[\w-]+\/)/.test(u) ? u : null;
  }

  works.forEach(function (w) {
    var url = safeUrl(w.url);
    var card = el(url ? "a" : "div", "card");
    if (url) {
      card.href = url;
      // 바깥 주소만 새 창으로, 사이트 안의 프로젝트 페이지는 같은 창에서 연다
      if (url.indexOf("https://") === 0) { card.target = "_blank"; card.rel = "noopener"; }
    }

    var thumb = el("div", "thumb");
    var img = safeUrl(w.image);
    if (img) {
      var i = document.createElement("img");
      i.src = img; i.alt = ""; i.loading = "lazy";
      thumb.appendChild(i);
    } else {
      thumb.appendChild(el("span", "initial", (w.title || "?").charAt(0)));
    }
    card.appendChild(thumb);

    var body = el("div", "body");
    body.appendChild(el("h3", null, w.title || ""));
    if (w.desc) body.appendChild(el("p", null, w.desc));
    if (Array.isArray(w.tags) && w.tags.length) {
      var tags = el("div", "tags");
      w.tags.forEach(function (t) { tags.appendChild(el("span", "tag", String(t))); });
      body.appendChild(tags);
    }
    card.appendChild(body);
    grid.appendChild(card);
  });

  // 비어 있는 자리 (작업물이 3개 미만일 때 채움)
  for (var k = works.length; k < EMPTY_SLOTS; k++) {
    var slot = el("div", "card empty");
    slot.setAttribute("aria-hidden", "true");
    var t = el("div", "thumb");
    t.appendChild(el("span", "plus", "+"));
    slot.appendChild(t);
    var b = el("div", "body");
    b.appendChild(el("div", "line w60"));
    b.appendChild(el("div", "line w90"));
    slot.appendChild(b);
    grid.appendChild(slot);
  }

  document.getElementById("count").textContent = works.length ? works.length + "개" : "준비 중";
  document.getElementById("year").textContent = new Date().getFullYear();
})();
