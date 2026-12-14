/* Knighton Architecture: project status banners and related-project links.
   This is the one place to add, change or remove them. They show on the Our Work cards (work.html)
   and on each project's own page.

   Each entry is keyed by the project page's file name in work/ (without .html):
     status:  the banner text, e.g. "In construction". Leave it out for no banner.
     tone:    "green" for a green tag; leave it out for charcoal.
     related: projects to link from this one, each { slug, title, img }:
              slug is the other page's file name in work/, img is a path from the site root.
   Example of a related link (for when the new Creamery project has its page):
     "project-one-ephnc-yfl6w": { status: "New project updates", tone: "green",
       related: [{ slug: "the-creamery-phase-two", title: "The Creamery, Phase Two", img: "assets/img/creamery-two.jpg" }] }, */
window.KA_PROJECTS = {
  "project-one-ephnc-yfl6w":          { status: "New project updates", tone: "green" },  /* The Creamery */
  "rodizio-grill-multiple-locations": { status: "New locations", tone: "green" },
  "project-one-ephnc-yfl6w-5etry":    { status: "In construction" },                     /* Fifth Ward Chapel */
  "tche-brazilian-grill":             { status: "Closed" }
};

(function () {
  var data = window.KA_PROJECTS || {};
  var slugOf = function (href) { return (href.split(/[?#]/)[0].split("/").pop() || "").replace(/\.html$/, ""); };
  var tag = function (p) {
    var s = document.createElement("span");
    s.className = "ka-status" + (p.tone === "green" ? " ka-status--green" : "");
    s.textContent = p.status;
    return s;
  };

  /* Our Work cards */
  var cards = document.querySelectorAll(".wk a");
  for (var i = 0; i < cards.length; i++) {
    var p = data[slugOf(cards[i].getAttribute("href"))];
    if (!p) continue;
    var im = cards[i].querySelector(".wk-im");
    if (p.status && im) im.appendChild(tag(p));
    if (p.related && p.related.length) {
      var r = document.createElement("span");
      r.className = "wk-related";
      r.textContent = "Related: " + p.related.map(function (x) { return x.title; }).join(", ");
      cards[i].appendChild(r);
    }
  }

  /* A project's own page */
  var hero = document.querySelector(".project-hero");
  if (!hero) return;
  var me = data[slugOf(location.pathname)];
  if (!me) return;
  if (me.status) hero.appendChild(tag(me));
  var text = document.querySelector(".project-text");
  if (me.related && me.related.length && text) {
    var box = document.createElement("div");
    box.className = "ka-related";
    box.innerHTML = '<p class="kicker">' + (me.related.length > 1 ? "Related projects" : "Related project") + "</p>";
    me.related.forEach(function (x) {
      var a = document.createElement("a");
      a.href = x.slug + ".html";
      a.innerHTML = '<img alt="" loading="lazy"><span></span>';
      a.querySelector("img").src = "../" + x.img;
      a.querySelector("span").textContent = x.title;
      box.appendChild(a);
    });
    text.appendChild(box);
  }
})();
