/* Litzor Studio page translation (same file in every litzor-studio.github.io page).
   - Picks the visitor's language from the browser (or the one they chose before), swaps every
     [data-i18n] element, and falls back to the English already written in the HTML.
   - Dictionary: load assets/text.js first; it sets window.I18N = { ko: { key: "..." }, ja: {...}, ... }.
     English is NOT in the dictionary: it is the HTML itself.
   - The choice is saved per site (litzor-studio.github.io), so it follows the visitor to every page. */
(function () {
  var NAMES = {
    en: "English", ko: "한국어", ja: "日本語", "zh-Hans": "简体中文", "zh-Hant": "繁體中文",
    es: "Español", pt: "Português", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский",
    pl: "Polski", tr: "Türkçe", id: "Bahasa Indonesia", th: "ไทย", vi: "Tiếng Việt", ar: "العربية",
  };
  var D = window.I18N || {};
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var en = {};
  nodes.forEach(function (el) { en[el.getAttribute("data-i18n")] = el.innerHTML; });
  var enTitle = document.title;

  function has(l) { return l === "en" || !!D[l]; }
  function pick() {
    try { var s = localStorage.getItem("litzor-lang"); if (s && has(s)) return s; } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || "").toLowerCase();
      if (l.indexOf("zh") === 0) {
        var z = /hant|tw|hk|mo/.test(l) ? "zh-Hant" : "zh-Hans";
        if (has(z)) return z;
        continue;
      }
      var b = l.split("-")[0];
      if (has(b)) return b;
    }
    return "en";
  }
  function apply(lang) {
    var t = lang === "en" ? {} : D[lang] || {};
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.innerHTML = t[k] != null ? t[k] : en[k];
    });
    document.title = t._title || enTitle;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    var sel = document.getElementById("lang");
    if (sel) sel.value = lang;
  }

  var sel = document.getElementById("lang");
  if (sel) {
    Object.keys(NAMES).forEach(function (k) {
      if (!has(k)) return;
      var o = document.createElement("option");
      o.value = k;
      o.textContent = NAMES[k];
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () {
      try { localStorage.setItem("litzor-lang", sel.value); } catch (e) {}
      apply(sel.value);
    });
  }
  apply(pick());
})();
