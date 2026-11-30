/* Share buttons for the petition.
   Reads window.SHARE = { url, xText, lineText, copyText, copied }.
   - X: posts xText as-is (it already holds the links; kept within 280).
   - LINE: shares the petition url with lineText as the message.
   - Copy: copies copyText (the full message with both links). */
(function () {
  var S = window.SHARE || {};
  var url = S.url || location.href;
  var enc = encodeURIComponent;
  document.querySelectorAll(".share-line").forEach(function (a) {
    a.href = "https://social-plugins.line.me/lineit/share?url=" + enc(url) + "&text=" + enc(S.lineText || "");
  });
  document.querySelectorAll(".share-x").forEach(function (a) {
    a.href = "https://x.com/intent/post?text=" + enc(S.xText || url);
  });
  document.querySelectorAll(".share-copy").forEach(function (b) {
    var label = b.textContent;
    var text = S.copyText || url;
    b.addEventListener("click", function () {
      var done = function () { b.textContent = S.copied || "Copied"; setTimeout(function () { b.textContent = label; }, 2000); };
      var fallback = function () { window.prompt("", text); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });
})();
