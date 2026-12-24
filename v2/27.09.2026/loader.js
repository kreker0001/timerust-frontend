(function () {
  const BASE_URL = "https://cdn.jsdelivr.net/gh/kreker0001/timerust-frontend@main/v2/27.09.2026/";

  // Core.js грузится и выполняется ПЕРВЫМ — остальные модули сразу зовут window.TMCore.*
  const CORE_MODULE = "6c3nYObtRjLn.js";

  const MODULES = [
    "Kf1U4d9sHhmp2.js",
    "258GuRDqz9ZR.js",
    "5HxgsfxKKIGn.js",
    "5qhbh4iEC5Tj.js",
    "9CoPitQYppl2.js",
    "bpqCGTj8KGxw.js",
    "CNNiZJ2nbMPZ.js",
    "cYGIv1gQaDan.js",
    "EGnl7RlD59dA.js",
    "egnPfYSF4sDS.js",
    "eVIhzvMAp9d0.js",
    "FDonUE14yHxK.js",
    "FTXGQtveT1V2.js",
    "hjeMcVE9hoCH.js",
    "i6Qt1yiWZJq4.js",
    "kRcvXGneZRrD.js",
    "kSyRlXS6KfHs.js",
    "LRKcfFC6S4I2.js",
    "NtyO7aaBTdxY.js",
    "oF7t1oLUSqYE.js",
    "q2VPmWpW2wCt.js",
    "R3pLay7Qw2Xn.js",
    "sKVJrkE0l39p.js",
    "tKTXWPm1he14.js",
    "VQ59Cc0Fy9Jb.js",
    "XmzgHGWH0BAt.js",
    "z8mcOpvHezrJ.js",
    "zntrP32AZrYT.js",
    "ZQkZwTkdyXzb.js",
  ];

  function loadScriptTag(src) {
    return new Promise((resolve, reject) => {
      const attach = () => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => resolve(s);
        s.onerror = () => reject(new Error('[Loader] не удалось загрузить ' + src));
        (document.body || document.head).appendChild(s);
      };
      if (document.body || document.head) attach();
      else document.addEventListener('DOMContentLoaded', attach, { once: true });
    });
  }

  async function boot() {
    try {
      await loadScriptTag(BASE_URL + CORE_MODULE);
    } catch (err) {
      console.error('[Loader] Критическая ошибка: Core.js не загрузился — модули отменены.', err);
      return;
    }
    const results = await Promise.allSettled(MODULES.map((name) => loadScriptTag(BASE_URL + name)));
    results.forEach((r, i) => {
      if (r.status === 'rejected') console.error('[Loader] Модуль "' + MODULES[i] + '" не загрузился:', r.reason);
    });
  }

  boot();
})();
