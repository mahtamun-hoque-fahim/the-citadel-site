(function () {
  var data = window.CITADEL;
  var names = data.skills.map(function (s) { return s.name; });
  var PHASES = ["ALL", "ALWAYS", "PRE", "BUILD", "POST", "STUCK", "DEPLOY", "ANYTIME", "REFERENCE"];
  var state = { q: "", phase: "ALL" };

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  // Pipeline step: link to the skill card when the step names a skill ("aria audit" -> aria).
  function step(label, gate) {
    var li = el("li");
    var first = label.split(" ")[0].toLowerCase();
    if (names.indexOf(first) > -1) {
      li.appendChild(el("a", { href: "#skill-" + first }, first));
      var rest = label.slice(first.length).trim();
      if (rest) li.appendChild(el("span", { class: "note" }, rest.toLowerCase()));
    } else {
      li.className = "checkpoint";
      li.appendChild(el("span", {}, label));
    }
    if (gate && !/gate/.test(label)) li.appendChild(el("span", { class: "gate" }, "gate"));
    else if (gate) li.lastChild.after(el("span", { class: "gate" }, "check"));
    return li;
  }
  var pre = document.getElementById("pre");
  data.pre.forEach(function (n) { pre.appendChild(step(n, false)); });
  var post = document.getElementById("post");
  data.post.forEach(function (p) { post.appendChild(step(p.name, p.gate)); });
  document.getElementById("stat-skills").textContent = data.skills.length;
  document.getElementById("stat-gates").textContent = data.post.filter(function (p) { return p.gate; }).length;

  var filters = document.getElementById("filters");
  PHASES.forEach(function (p) {
    var b = el("button", { type: "button", "aria-pressed": String(p === state.phase) }, p === "ALL" ? "All" : p);
    b.addEventListener("click", function () {
      state.phase = p;
      [].forEach.call(filters.children, function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      render();
    });
    filters.appendChild(b);
  });
  document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); render(); });

  var grid = document.getElementById("grid");
  var count = document.getElementById("count");
  function render() {
    grid.textContent = "";
    var shown = data.skills.filter(function (s) {
      var inPhase = state.phase === "ALL" || s.phases.indexOf(state.phase) > -1;
      var inQuery = !state.q || (s.name + " " + s.summary).toLowerCase().indexOf(state.q) > -1;
      return inPhase && inQuery;
    });
    shown.forEach(function (s) {
      var li = el("li", { class: "card", id: "skill-" + s.name });
      li.appendChild(el("h3", {}, s.name));
      var tags = el("div", { class: "tags" });
      s.phases.forEach(function (p) { tags.appendChild(el("span", {}, p)); });
      li.appendChild(tags);
      var p = el("p", {}, s.summary);
      li.appendChild(p);
      var row = el("div", { class: "row" });
      row.appendChild(el("a", { href: s.download, download: "" }, "Download .zip"));
      if (s.summary.length > 220) {
        var more = el("button", { type: "button", "aria-expanded": "false" }, "Read more");
        more.addEventListener("click", function () {
          var open = li.classList.toggle("open");
          more.setAttribute("aria-expanded", String(open));
          more.textContent = open ? "Show less" : "Read more";
        });
        row.appendChild(more);
      }
      li.appendChild(row);
      grid.appendChild(li);
    });
    if (!shown.length) grid.appendChild(el("li", { class: "empty" }, "No skill matches. Clear the search or pick another phase."));
    count.textContent = shown.length === data.skills.length ? data.skills.length + " skills" : shown.length + " of " + data.skills.length + " skills";
  }
  render();

  // A pipeline link to a filtered-out card resets the filters first.
  window.addEventListener("hashchange", function () {
    var id = location.hash.slice(1);
    if (id.indexOf("skill-") === 0 && !document.getElementById(id)) {
      state.phase = "ALL"; state.q = ""; document.getElementById("q").value = "";
      [].forEach.call(filters.children, function (c, i) { c.setAttribute("aria-pressed", String(i === 0)); });
      render();
      var t = document.getElementById(id); if (t) t.scrollIntoView();
    }
  });

  var root = document.documentElement;
  document.getElementById("theme").addEventListener("click", function () {
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });
})();
