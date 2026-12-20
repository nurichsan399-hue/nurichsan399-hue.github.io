/* Script bersama: menu mobile, animasi scroll, tahun footer, daftar skill */

function skillRow(s, current) {
  return '<li><a href="skill.html?s=' + s.id + '"' + (current ? ' class="current" aria-current="page"' : "") + ">" +
    '<span class="ico">' + iconSVG(ICON_KEY[s.id], 34) + "</span>" +
    '<span class="bar"></span>' +
    '<span class="name">' + s.nama + "</span>" +
    '<span class="go">→</span></a></li>';
}

function renderSkillList(el, currentId) {
  if (!el) return;
  el.innerHTML = SKILLS.map(function (s) { return skillRow(s, s.id === currentId); }).join("");
  if (el.classList.contains("stagger")) {
    Array.prototype.forEach.call(el.children, function (li, i) { li.style.animationDelay = (0.25 + i * 0.07) + "s"; });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Menu mobile
  var burger = document.querySelector(".burger");
  var menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      burger.classList.toggle("open"); menu.classList.toggle("open");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { burger.classList.remove("open"); menu.classList.remove("open"); });
    });
  }

  // Tahun di footer
  var y = document.getElementById("tahun");
  if (y) y.textContent = new Date().getFullYear();

  // Animasi muncul saat di-scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("show"); });
  }
});
