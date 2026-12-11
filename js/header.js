(function () {
  var p = location.pathname;
  var links = [["/", "Home"], ["/#guide", "Guide"], ["/#tips", "Tips"], ["/#faq", "FAQ"]];
  var html = '<header class="hdr"><div class="wrap">' +
    '<a class="logo" href="/" aria-label="BitLife Unblocked home"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#b3122b"/><path d="M20 14h14a9 9 0 0 1 5 16 10 10 0 0 1-6 20H20z" fill="#ffc21a"/><path d="M28 22v8h5a4 4 0 0 0 0-8zm0 16v8h6a4 4 0 0 0 0-8z" fill="#b3122b"/></svg>Bit<b>Life</b> Web</a>' +
    '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>' +
    '<nav class="nav" id="nav" aria-label="Main">' +
    links.map(function (l) { return '<a href="' + l[0] + '"' + (l[0] === p ? ' class="on"' : '') + '>' + l[1] + '</a>'; }).join("") +
    '<a class="btn" href="/play.html">Play Now</a></nav></div></header>';
  var host = document.getElementById("site-header");
  if (!host) return;
  host.innerHTML = html;
  var b = host.querySelector(".burger"), n = host.querySelector(".nav");
  b.addEventListener("click", function () {
    var o = n.classList.toggle("open");
    b.classList.toggle("open", o);
    b.setAttribute("aria-expanded", o);
  });
  n.addEventListener("click", function (e) { if (e.target.tagName === "A") { n.classList.remove("open"); b.classList.remove("open"); } });
})();
