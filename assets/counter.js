/* Visit counter (GoatCounter): no cookies, no personal data.
   To turn it on, put your GoatCounter code here: the part before ".goatcounter.com".
   Leave it empty to keep counting off. */
(function () {
  var CODE = "linekidsjapan";
  if (!CODE) return;
  // Don't count local testing.
  if (location.hostname === "localhost" || location.protocol === "file:") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + CODE + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
