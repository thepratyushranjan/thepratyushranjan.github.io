(function () {
  "use strict";

  /* ---------- Theme toggle (dark default) ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", function () {
    var light = root.getAttribute("data-theme") === "light";
    if (light) root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", "light");
    try { localStorage.setItem("theme", light ? "dark" : "light"); } catch (e) {}
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll + benchmark bars ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  function fillBars(scope) {
    scope.querySelectorAll(".bar i[data-w]").forEach(function (b) { b.style.width = b.dataset.w + "%"; });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); fillBars(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); fillBars(el); });
  }

  /* ---------- Case study tabs ---------- */
  var tabs = document.querySelectorAll(".case-tab");
  function showCase(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) { panel.hidden = !on; if (on) panel.classList.add("in"); }
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showCase(t); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus(); showCase(next);
    });
  });
  if (tabs.length) showCase(tabs[0]);

  /* ---------- Project filters ---------- */
  var chips = document.querySelectorAll(".chip[data-filter]");
  var pCards = document.querySelectorAll("#projects [data-cats]");
  var countEl = document.getElementById("filter-count");
  function applyFilter(f) {
    var shown = 0;
    pCards.forEach(function (c) {
      var ok = f === "all" || (" " + c.dataset.cats + " ").indexOf(" " + f + " ") !== -1;
      c.hidden = !ok;
      if (ok) { shown++; c.classList.add("in"); }
    });
    document.querySelectorAll("#projects .sub-head").forEach(function (h) {
      var grid = h.nextElementSibling;
      h.hidden = grid && !grid.querySelector("[data-cats]:not([hidden])");
    });
    chips.forEach(function (ch) { ch.setAttribute("aria-pressed", ch.dataset.filter === f ? "true" : "false"); });
    if (countEl) countEl.textContent = f === "all" ? "" : shown + " matching";
  }
  chips.forEach(function (ch) { ch.addEventListener("click", function () { applyFilter(ch.dataset.filter); }); });

  /* ---------- Experience trace ---------- */
  // Dates are "YYYY-MM"; end: null means the span is still running.
  var spans = [
    {
      id: "career", depth: 0, kind: "root", name: "career", label: "career · software engineering",
      start: "2022-11", end: null,
      title: "Career trace", sub: "Software engineering, from backend foundations to Generative AI systems",
      attrs: { focus: "Python · backend · Generative AI", location: "India" },
      events: [
        "<strong>Backend foundations</strong>: Django REST Framework, MySQL, Redis, Celery",
        "<strong>Production ownership</strong>: large-scale systems on AWS with RBAC",
        "<strong>Generative AI systems</strong>: multi-agent AI, RAG, LLM deployment, technical leadership"
      ]
    },
    {
      id: "cxl", depth: 1, kind: "job", name: "Cxl Technologies", label: "Backend Developer (Python)",
      start: "2022-11", end: "2024-07",
      title: "Cxl Technologies", sub: "Backend Developer (Python) · Noida, India",
      attrs: { stack: ["Python", "Django REST Framework", "MySQL", "Redis", "Celery", "JWT", "React.js"] },
      events: [
        "Built backend services and REST APIs for a <strong>Life Science CRM</strong>",
        "Implemented <strong>JWT authentication</strong> and role-based access control",
        "Added Redis caching and Celery task orchestration; shipped with frontend and DevOps teams"
      ]
    },
    {
      id: "ets", depth: 1, kind: "job", name: "Effective Technology Solutions", label: "Backend Developer",
      start: "2024-10", end: "2025-03",
      title: "Effective Technology Solutions", sub: "Backend Developer · Mathura, India",
      attrs: { stack: ["Python", "Django REST Framework", "MySQL", "Redis", "Celery", "AWS EC2", "AWS S3"] },
      events: [
        "Built modules for a <strong>large-scale ticketing system</strong>: refunds, exchanges, QR/barcode validation",
        "Implemented <strong>policy-based access control</strong> (RBAC)",
        "Delivered high-throughput REST APIs with Redis caching and Celery jobs on AWS",
        "Owned implementation through deployment and production support"
      ]
    },
    {
      id: "io", depth: 1, kind: "job", name: "Invincible Ocean", label: "Software Engineer II, AI & Backend",
      start: "2025-03", end: null,
      title: "Invincible Ocean", sub: "Software Engineer II, AI & Backend · Gurugram, India",
      attrs: { stack: ["Python", "FastAPI", "LangGraph", "Google ADK", "MCP", "PostgreSQL", "pgvector", "Redis", "Celery", "ClickHouse", "vLLM", "Azure", "AWS"] },
      events: [
        "Lead <strong>AI R&amp;D</strong> and technical direction across AI products",
        "Architected <strong>Cloudtuner.ai</strong>, a production AI FinOps assistant (RAG + multi-agent)",
        "Owned architecture of <strong>Roboi.ai</strong>, an edge AI video analytics platform",
        "Mentor developers and run code reviews"
      ]
    },
    {
      id: "rd", depth: 2, kind: "child", name: "AI R&D & Technical Leadership", label: "llm · slm · evals",
      start: "2025-03", end: null, parent: "io",
      title: "AI R&D & Technical Leadership", sub: "Invincible Ocean · runs in parallel with the products",
      attrs: { stack: ["Foundation models", "SLMs", "Model evaluation", "Langfuse"] },
      events: [
        "Drive <strong>LLM and SLM R&amp;D</strong> and product research",
        "Benchmark foundation models and small language models for <strong>accuracy, latency, and cost</strong>",
        "Provide technical leadership on AI system and multi-agent architecture",
        "Drove product delivery from architecture to production deployment"
      ]
    },
    {
      id: "roboi", depth: 2, kind: "child", name: "Roboi.ai · Edge AI Platform", label: "edge · llm verification",
      start: "2025-03", end: null, parent: "io",
      title: "Roboi.ai · Edge AI Video Analytics", sub: "Invincible Ocean · product",
      attrs: { stack: ["NVIDIA Jetson Orin Nano", "FastAPI", "Redis Pub/Sub", "Celery", "WebSockets/SSE", "ClickHouse", "MongoDB", "vLLM", "Azure AI Foundry", "AWS EKS"] },
      events: [
        "Owned architecture of a real-time <strong>edge AI</strong> platform: multi-camera analytics, anomaly detection, attendance, zone monitoring",
        "Designed an <strong>event-driven distributed backend</strong> for ingestion, verification, and real-time alerts",
        "Built a <strong>multimodal LLM verification layer</strong> to automate false-positive filtering",
        "Deployed custom LLMs in <strong>India (E2E Networks)</strong> and the <strong>UAE (Azure AI Foundry)</strong>"
      ]
    },
    {
      id: "cloudtuner", depth: 2, kind: "child", name: "Cloudtuner.ai · AI FinOps", label: "rag · multi-agent",
      start: "2025-03", end: null, parent: "io",
      title: "Cloudtuner.ai · AI FinOps Assistant", sub: "Invincible Ocean · product",
      attrs: { stack: ["LangGraph", "LangChain", "Google ADK", "MCP", "PostgreSQL", "pgvector", "Langfuse", "FastAPI", "SSE"] },
      events: [
        "Production assistant (RAG + agents) that <strong>cut manual cloud cost analysis by 60%</strong>",
        "Multi-agent system automating <strong>20+ cloud operations</strong> with human-in-the-loop approval",
        "Hybrid retrieval (BM25 + vector, reranking, query rewriting) with recall@k / MRR tracking",
        "Async SSE streaming that <strong>cut AI response latency by 30–40%</strong>"
      ]
    }
  ];

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var now = new Date();
  function toIdx(ym) {
    if (!ym) return now.getFullYear() * 12 + now.getMonth();
    var p = ym.split("-");
    return parseInt(p[0], 10) * 12 + (parseInt(p[1], 10) - 1);
  }
  function fmtYM(ym) {
    if (!ym) return "Present";
    var i = toIdx(ym);
    return MONTHS[i % 12] + " " + Math.floor(i / 12);
  }
  function fmtDur(months) {
    var y = Math.floor(months / 12), m = months % 12;
    if (y && m) return y + "y " + m + "m";
    return y ? y + "y" : m + "m";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  var minI = toIdx("2022-11");
  var maxI = toIdx(null) + 1; // include current month
  var total = maxI - minI;

  // Total experience = sum of company tenures (excludes gaps between jobs).
  var expMonths = spans.filter(function (x) { return x.kind === "job"; })
    .reduce(function (acc, x) { return acc + (toIdx(x.end) - toIdx(x.start)); }, 0);
  document.getElementById("trace-duration").textContent = fmtDur(expMonths) + " (~" + Math.round(expMonths / 12) + " years)";

  // Axis ticks: one per year
  var ticks = document.getElementById("axis-ticks");
  var firstYear = Math.floor(minI / 12);
  var lastYear = Math.floor((maxI - 1) / 12);
  var tickHtml = "";
  for (var y = firstYear + 1; y <= lastYear; y++) {
    var pos = ((y * 12 - minI) / total) * 100;
    if (pos < 96) tickHtml += '<span style="left:' + pos.toFixed(2) + '%">' + y + "</span>";
  }
  ticks.innerHTML = tickHtml;

  // Rows
  var list = document.getElementById("spans");
  var rowsHtml = spans.map(function (s) {
    var a = toIdx(s.start), b = toIdx(s.end) + 1;
    var left = ((a - minI) / total) * 100;
    var width = Math.max(((b - a) / total) * 100, 2);
    var dur = s.kind === "root" ? fmtYM(s.start) + " – " + fmtYM(s.end) : fmtDur(toIdx(s.end) - a);
    var tree = s.depth === 0 ? "" : s.depth === 1 ? "├─" : "│ └─";
    var cls = s.kind === "root" ? "root" : s.kind === "child" ? "child" : "";
    if (!s.end) cls += " running";
    return (
      '<button class="span-row" type="button" role="listitem" aria-pressed="false" data-id="' + s.id + '"' +
      ' aria-label="' + esc(s.name + ", " + fmtYM(s.start) + " to " + fmtYM(s.end)) + '">' +
        '<span class="span-label" style="padding-left:' + (s.depth * 14) + 'px">' +
          (tree ? '<span class="tree">' + tree + "</span>" : "") +
          '<span class="name">' + esc(s.name) + "</span>" +
          '<span class="kind">' + ({ root: "career", job: "company", child: "project" }[s.kind]) + "</span>" +
        "</span>" +
        '<span class="span-track"><span class="span-bar ' + cls + '" style="left:' + left.toFixed(2) + "%;width:" + width.toFixed(2) + '%">' + dur + "</span></span>" +
      "</button>"
    );
  }).join("");
  list.innerHTML = rowsHtml;

  var detail = document.getElementById("span-detail");
  function select(id) {
    var s = spans.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    list.querySelectorAll(".span-row").forEach(function (r) { r.setAttribute("aria-pressed", r.dataset.id === id ? "true" : "false"); });
    var a = toIdx(s.start), b = toIdx(s.end) + 1;
    var status = s.end ? '<span class="badge ok">completed</span>' : '<span class="badge run">current</span>';
    var attrHtml =
      '<div class="attr"><span class="k">status</span><span>' + status + "</span></div>" +
      '<div class="attr"><span class="k">period</span><span>' + fmtYM(s.start) + " – " + fmtYM(s.end) + "</span></div>" +
      '<div class="attr"><span class="k">duration</span><span>' + (s.kind === "root" ? fmtDur(expMonths) + " of experience" : fmtDur(toIdx(s.end) - a)) + "</span></div>";
    Object.keys(s.attrs).forEach(function (k) {
      var v = s.attrs[k];
      var val = Array.isArray(v)
        ? '<span class="tags" style="margin:0;gap:5px">' + v.map(function (t) { return '<span class="tag" style="font-size:11px;padding:1px 7px">' + esc(t) + "</span>"; }).join("") + "</span>"
        : esc(v);
      attrHtml += '<div class="attr"><span class="k">' + esc(k) + "</span><span>" + val + "</span></div>";
    });
    // events contain trusted inline markup authored above
    var evHtml = s.events.map(function (e) { return "<li>" + e + "</li>"; }).join("");
    detail.innerHTML =
      "<div><h3>" + esc(s.title) + '</h3><p class="sub">' + esc(s.sub) + "</p>" + attrHtml + "</div>" +
      '<div><p class="events-title">Highlights</p><ul class="events">' + evHtml + "</ul></div>";
  }
  list.addEventListener("click", function (e) {
    var row = e.target.closest(".span-row");
    if (row) select(row.dataset.id);
  });
  select("io");
})();
