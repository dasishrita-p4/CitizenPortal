(function (global) {
  "use strict";
  global.portalOnReady = function portalOnReady(fn) {
    if (document.readyState === "complete") {
      global.setTimeout(fn, 0);
    } else {
      global.addEventListener("load", fn);
    }
  };
})(typeof window !== "undefined" ? window : this);
