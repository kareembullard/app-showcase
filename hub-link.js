/* hub-link.js - for an app that lives in its own repo. It lets the app join the hub:
   swipe sideways = next app, two fingers up or down = next lane, pinch = the map, and dark mode follows the hub.
   Add this at the end of the app's body:
     <script src="https://apps.kareembullard.com/hub-link.js" defer></script>
   The hub sets data-theme="light", "dark" or nothing on the app's <html>. Any [data-hub-work] button opens "Work with me".
   Opened outside the hub, it does nothing. It never reads or sends what is in the app. */
(function () {
  "use strict";
  var solo = window.parent === window, R = document.documentElement;
  if (solo) return;
  var HUB = "https://apps.kareembullard.com", from = document.currentScript && document.currentScript.src; try { if (from) HUB = new URL(from).origin; } catch (e) {}
  var tell = function (o) { o.tpl = 1; try { parent.postMessage(o, HUB); } catch (e) {} };
  addEventListener("message", function (e) { var d = e.data; if (e.source !== parent || e.origin !== HUB || !d || d.tpl !== 1 || d.type !== "theme") return; if (d.theme === "light" || d.theme === "dark") R.setAttribute("data-theme", d.theme); else R.removeAttribute("data-theme"); });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hub-work]")) tell({ type: "work" }); });
  var g = null, go = function (dir) { g = null; tell({ type: "nav", dir: dir }); };
  var two = function (t) { return { two: 1, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), y: (t[0].clientY + t[1].clientY) / 2 }; };
  /* a sideways swipe inside something that scrolls sideways belongs to that thing, not to the hub */
  var busy = function (el) { if (el.closest && el.closest("input,textarea,select,dialog,canvas,[data-no-swipe]")) return true; for (; el && el !== document.body && el.nodeType === 1; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; };
  document.addEventListener("touchstart", function (e) { var t = e.touches; g = t.length === 2 ? two(t) : t.length === 1 && !busy(e.target) ? { x: t[0].clientX, y: t[0].clientY, t: Date.now() } : null; }, { passive: true });
  document.addEventListener("touchmove", function (e) { if (!g || !g.two || e.touches.length !== 2) return; if (e.cancelable) e.preventDefault(); var n = two(e.touches); if (n.d < g.d * 0.68) go("map"); else if (Math.abs(n.y - g.y) > 70 && Math.abs(n.d - g.d) < 60) go(n.y < g.y ? "down" : "up"); }, { passive: false });
  document.addEventListener("touchend", function (e) { if (!g || g.two || !e.changedTouches[0]) return; var x = e.changedTouches[0].clientX - g.x, y = e.changedTouches[0].clientY - g.y, q = Date.now() - g.t < 700; g = null; if (q && Math.abs(x) > 80 && Math.abs(x) > 2.2 * Math.abs(y)) go(x < 0 ? "next" : "prev"); }, { passive: true });
  tell({ type: "hello" });
})();
