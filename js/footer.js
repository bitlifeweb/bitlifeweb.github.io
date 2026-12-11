(function () {
  var host = document.getElementById("site-footer");
  if (!host) return;
  host.innerHTML = '<footer class="ftr"><div class="wrap"><div class="fg">' +
    '<div><h3>BitLife Unblocked</h3><p>A free fan-made hub for playing the BitLife life simulator in your browser, with guides, tips and answers for every stage of life.</p></div>' +
    '<div><h3>Explore</h3><a href="/">Home</a><a href="/play">Play BitLife</a><a href="/#guide">Walkthrough</a><a href="/#tips">Tips</a></div>' +
    '<div><h3>Help</h3><a href="/#faq">FAQ</a><a href="/#stages">Life stages</a><a href="/#ribbons">Ribbons</a></div>' +
    '<div><h3>Legal</h3><a href="/dmca">DMCA</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div></div>' +
    '<small>&copy; ' + new Date().getFullYear() + ' bitlifeweb.github.io. Unofficial fan site. BitLife is a trademark of its respective owner; this site is not affiliated with or endorsed by the game&rsquo;s developer.</small></div></footer>';
})();
