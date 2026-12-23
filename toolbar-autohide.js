"use strict";
// 讀經、背誦時往下捲，底部工具列收起；往上捲或捲到底再出現。
(() => {
  const bar = document.querySelector(".bottom-toolbar");
  if (!bar) return;
  let last = window.scrollY;
  let ticking = false;
  function update() {
    const y = window.scrollY;
    const delta = y - last;
    if (Math.abs(delta) > 8) {
      bar.classList.toggle("is-tucked", delta > 0 && y > 120);
      last = y;
    }
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) bar.classList.remove("is-tucked");
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, {passive: true});
  bar.addEventListener("focusin", () => bar.classList.remove("is-tucked"));
  // 重新整理後回到頁面中段時，從那裡開始算，不會一捲就收起。
  window.addEventListener("pageshow", () => { last = window.scrollY; });
})();
