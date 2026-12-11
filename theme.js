// 테마: 저장된 선택(light/dark)을 화면 그리기 전에 적용 — 깜빡임 방지
(function () {
  var KEY = "solhd-theme";
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(mode) {
    if (mode === "light" || mode === "dark") root.setAttribute("data-theme", mode);
    else root.removeAttribute("data-theme");
  }
  apply(saved());

  // 버튼 연결 (본문이 그려진 뒤)
  document.addEventListener("DOMContentLoaded", function () {
    var btns = document.querySelectorAll(".theme button");
    function mark(mode) {
      btns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false");
      });
    }
    mark(saved() || "auto");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var mode = b.dataset.mode;
        try {
          if (mode === "auto") localStorage.removeItem(KEY);
          else localStorage.setItem(KEY, mode);
        } catch (e) {}
        apply(mode);
        mark(mode);
      });
    });
  });
})();
