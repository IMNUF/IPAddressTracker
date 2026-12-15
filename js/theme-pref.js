 (function () {
      var saved = null;
      try { saved = localStorage.getItem("ip-tracker-color-scheme"); } catch (e) {}
      var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.dataset.colorScheme = dark ? "dark" : "light";
    })();