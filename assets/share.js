/* Share buttons for the petition. Reads window.SHARE = { url, text, copied }. */
(function () {
  var S = window.SHARE || {};
  var url = encodeURIComponent(S.url || location.href);
  var text = encodeURIComponent(S.text || document.title);
  document.querySelectorAll(".share-line").forEach(function (a) {
    a.href = "https://social-plugins.line.me/lineit/share?url=" + url + "&text=" + text;
  });
  document.querySelectorAll(".share-x").forEach(function (a) {
    a.href = "https://x.com/intent/post?text=" + text + "&url=" + url;
  });
  document.querySelectorAll(".share-copy").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var done = function () { b.textContent = S.copied || "Copied"; setTimeout(function () { b.textContent = label; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(S.url).then(done, function () { window.prompt("", S.url); });
      } else {
        window.prompt("", S.url);
      }
    });
  });
})();
