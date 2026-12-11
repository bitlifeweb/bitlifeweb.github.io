(function () {
  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });

  var start = document.getElementById("start-game"), frame = document.getElementById("game-frame");
  if (start && frame) {
    start.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = frame.getAttribute("data-src");
      f.title = "BitLife Unblocked web game";
      f.allow = "fullscreen; autoplay; gamepad";
      f.setAttribute("allowfullscreen", "");
      f.loading = "lazy";
      frame.innerHTML = "";
      frame.appendChild(f);
    });
    var fs = document.getElementById("fs-btn");
    if (fs) fs.addEventListener("click", function () { if (frame.requestFullscreen) frame.requestFullscreen(); });
  }
})();
