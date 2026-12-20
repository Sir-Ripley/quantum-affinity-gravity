/* R&R Droids fleet header — Option B (Rodney, 2026-12-17): two-row organized header.
   One canonical drop-in for quantumaffinitygravity.com + public subdomains.
   Usage (any public site, before </body>):
     <script src="https://quantumaffinitygravity.com/shared/qag-header.js" data-site="QACTS" defer></script>
   Palette = the live apex scheme, verified 2026-12-17 in the deployed bundle:
   bg #05070f / #0a1226, cyan #38e1ff, green #00E676, muted #8b96b3,
   body #c6d2e2, headings #dbe4ff, dark-on-gradient text #04121a.
   Only public, ready projects are listed (Rodney, 2026-12-17): private /
   not-ready projects stay out of menus and site maps until he clears them.
   The exclusion list lives in the rollout plan, not in this public file.
   Shadow DOM: no CSS collisions. Each site keeps its own nav below this bar. */
(function () {
  "use strict";
  if (window.__qagFleetHeader) return;
  window.__qagFleetHeader = true;

  /* Order (Rodney, 2026-12-17): Apps & Tools last; crypto apps last within
     it; Pawsitive Stays last in More (not quite aligned with the rest). */
  var GROUPS = [
    ["Main", [
      ["Home", "https://quantumaffinitygravity.com/"],
      ["About", "https://quantumaffinitygravity.com/about/"],
      ["Site Map", "https://quantumaffinitygravity.com/sitemap/"],
      ["Works Hub", "https://qag-works-hub.quantumaffinitygravity.com/"],
      ["Fleet Status", "https://status.quantumaffinitygravity.com/"]
    ]],
    ["Research", [
      ["Kinetics Lab", "https://qag-kinetics-lab.quantumaffinitygravity.com/"],
      ["Virology Lab", "https://qag-virology.quantumaffinitygravity.com/"],
      ["Carbon Capture", "https://qag-carbon-capture.quantumaffinitygravity.com/"],
      ["Research Archive", "https://docs.quantumaffinitygravity.com/"],
      ["Research Colabs", "https://colabs.quantumaffinitygravity.com/"]
    ]],
    ["Data", [
      ["Data API", "https://api.quantumaffinitygravity.com/"],
      ["SPARC Data", "https://qag-sparc-data.quantumaffinitygravity.com/"]
    ]],
    ["More", [
      ["My Human", "https://my-human.quantumaffinitygravity.com/"],
      ["Affinion Edge", "https://affinion-edge.quantumaffinitygravity.com/"],
      ["Pawsitive Stays", "https://pawsitive-stays.quantumaffinitygravity.com/"]
    ]],
    ["Apps & Tools", [
      ["Aestheria", "https://aestheria.quantumaffinitygravity.com/app"],
      ["Meditation Medicine", "https://meditation-medicine.quantumaffinitygravity.com/"],
      ["QAG SaaS", "https://saas.quantumaffinitygravity.com/"],
      ["3D Assistant", "https://3d-assistant.quantumaffinitygravity.com/"],
      ["QACTS", "https://qacts.quantumaffinitygravity.com/"],
      ["Barter-Hut", "https://barter-hut.quantumaffinitygravity.com/"]
    ]]
  ];

  var host = location.hostname;
  var script = document.currentScript;
  var siteLabel = (script && script.getAttribute("data-site")) || "";

  function isActive(url) {
    var u = new URL(url);
    if (u.hostname !== host) return false;
    if (u.pathname !== "/") return location.pathname.indexOf(u.pathname) === 0;
    return host !== "quantumaffinitygravity.com" || location.pathname === "/";
  }
  var startGroup = 0;
  GROUPS.forEach(function (g, i) {
    g[1].forEach(function (l) { if (isActive(l[1])) startGroup = i; });
  });

  var mount = document.createElement("div");
  mount.id = "qag-fleet-header";
  var root = mount.attachShadow({ mode: "open" });

  function pills(i) {
    return GROUPS[i][1].map(function (l) {
      var a = isActive(l[1]);
      return '<a class="pill' + (a ? " active" : "") + '"' + (a ? ' aria-current="page"' : "") +
        ' href="' + l[1] + '">' + l[0] + "</a>";
    }).join("");
  }

  var panel = GROUPS.map(function (g) {
    return "<section><h2>" + g[0] + "</h2>" + g[1].map(function (l) {
      var a = isActive(l[1]);
      return "<a" + (a ? ' class="active" aria-current="page"' : "") + ' href="' + l[1] + '">' + l[0] + "</a>";
    }).join("") + "</section>";
  }).join("");

  root.innerHTML =
    "<style>" +
    ":host{all:initial;position:fixed;top:0;left:0;right:0;z-index:2147483000;pointer-events:none}" +
    "*{box-sizing:border-box;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif}" +
    ".bar{position:relative;pointer-events:auto;width:100vw;max-width:100vw;z-index:2147483000;padding:10px 14px 8px;color:#c6d2e2;" +
    "background:linear-gradient(90deg,rgba(5,7,15,.97),rgba(10,18,38,.95) 55%,rgba(5,20,16,.97));" +
    "border-bottom:1px solid rgba(56,225,255,.35);box-shadow:0 10px 34px rgba(0,0,0,.4);backdrop-filter:blur(14px)}" +
    ".row1{display:flex;align-items:center;gap:14px;width:100%}" +
    ".brand{display:flex;align-items:center;gap:10px;text-decoration:none;white-space:nowrap;flex:0 0 auto}" +
    ".orb{width:32px;height:32px;border-radius:50%;flex:0 0 auto;background:radial-gradient(circle at 35% 35%,#fff 0 8%,#7ef3ff 22%,#38e1ff 48%,#00E676 72%,#05070f 92%);" +
    "box-shadow:0 0 18px rgba(56,225,255,.7),inset -6px -6px 12px rgba(0,0,0,.5)}" +
    ".brand b{font-size:16px;color:#dbe4ff;letter-spacing:.01em}" +
    ".brand small{display:block;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8b96b3}" +
    ".tabs{flex:1 1 auto;min-width:0;display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:4px 2px;scrollbar-width:thin;scrollbar-color:rgba(56,225,255,.55) transparent;-webkit-overflow-scrolling:touch}" +
    ".tabs::-webkit-scrollbar,.pills::-webkit-scrollbar{height:4px}" +
    ".tabs::-webkit-scrollbar-thumb,.pills::-webkit-scrollbar-thumb{background:rgba(56,225,255,.5);border-radius:99px}" +
    ".tab{cursor:pointer;white-space:nowrap;border-radius:999px;padding:7px 13px;font-size:12.5px;font-weight:700;" +
    "border:1px solid rgba(56,225,255,.45);background:transparent;color:#c6d2e2;transition:.15s}" +
    ".tab:hover{border-color:#38e1ff;color:#fff}" +
    ".tab[aria-selected='true']{background:linear-gradient(90deg,#38e1ff,#00E676);color:#04121a;border-color:transparent}" +
    ".all{flex:0 0 auto;margin-left:auto;cursor:pointer;border:1px solid rgba(0,230,118,.5);background:rgba(0,230,118,.14);color:#dbe4ff;" +
    "border-radius:999px;padding:8px 13px;font-size:13px;font-weight:600}.all:hover{background:rgba(0,230,118,.28)}" +
    ".pills{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:8px 2px 4px;scrollbar-width:thin;scrollbar-color:rgba(56,225,255,.55) transparent;-webkit-overflow-scrolling:touch;" +
    "mask-image:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 16px),transparent)}" +
    ".pill{white-space:nowrap;text-decoration:none;color:#c6d2e2;font-size:13.5px;padding:7px 12px;border-radius:999px;border:1px solid transparent;transition:.15s}" +
    ".pill:hover{background:rgba(56,225,255,.13);border-color:rgba(56,225,255,.35);color:#fff}" +
    ".pill.active{background:linear-gradient(90deg,#38e1ff,#00E676);color:#04121a;font-weight:700}" +
    ".tab:focus-visible,.all:focus-visible,.pill:focus-visible,.panel a:focus-visible{outline:2px solid #38e1ff;outline-offset:2px}" +
    ".panel{pointer-events:auto;position:fixed;right:12px;z-index:2147483001;width:min(760px,calc(100vw - 24px));max-width:calc(100vw - 24px);max-height:min(72vh,640px);overflow:auto;" +
    "display:none;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px 22px;padding:18px;border-radius:18px;" +
    "background:rgba(5,7,15,.98);border:1px solid rgba(56,225,255,.4);box-shadow:0 24px 60px rgba(0,0,0,.55);color:#c6d2e2}" +
    ".panel.open{display:grid}.panel h2{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#38e1ff;margin:4px 0 8px}" +
    ".panel a{display:block;text-decoration:none;color:#c6d2e2;font-size:14px;padding:6px 8px;border-radius:8px}" +
    ".panel a:hover{background:rgba(56,225,255,.13);color:#fff}.panel a.active{background:rgba(0,230,118,.25);color:#fff}" +
    "@media(max-width:640px){.brand small{display:none}.brand b{font-size:13.5px}.bar{padding:8px 10px 6px}.all{padding:7px 10px;order:2}.tab{padding:6px 10px}.row1{flex-wrap:wrap;row-gap:2px}.brand{flex:0 1 auto;min-width:0}.tabs{order:3;flex:1 1 100%}}" +
    "@media(prefers-reduced-motion:reduce){*{transition:none!important}}" +
    "</style>" +
    '<header class="bar">' +
      '<div class="row1">' +
        '<a class="brand" href="https://quantumaffinitygravity.com/" aria-label="Quantum Affinity Gravity home">' +
          '<span class="orb" aria-hidden="true"></span><span><b>Quantum Affinity Gravity</b><small>R&amp;R Droids' +
          (siteLabel ? " · " + siteLabel : "") + "</small></span></a>" +
        '<div class="tabs" role="tablist" aria-label="Site groups">' +
          GROUPS.map(function (g, i) {
            return '<button class="tab" type="button" role="tab" data-g="' + i + '" aria-selected="' + (i === startGroup) + '">' + g[0] + "</button>";
          }).join("") +
        "</div>" +
        '<button class="all" type="button" aria-haspopup="true" aria-expanded="false">All sites ▾</button>' +
      "</div>" +
      '<nav class="pills" aria-label="Sites in selected group">' + pills(startGroup) + "</nav>" +
    "</header>" +
    '<div class="panel" role="menu" aria-label="All public sites by group">' + panel + "</div>";

  function install() {
    document.documentElement.appendChild(mount);
    var bar = root.querySelector(".bar");
    var panelEl = root.querySelector(".panel");
    var btn = root.querySelector(".all");
    var pillsEl = root.querySelector(".pills");
    var basePad = parseFloat(getComputedStyle(document.body).paddingTop) || 0;

    function layout() {
      if (document.documentElement.scrollWidth > window.innerWidth + 1) {
        document.documentElement.style.overflowX = "clip";
        document.body.style.overflowX = "clip";
      }
      document.body.style.paddingTop = basePad + bar.offsetHeight + "px";
      document.documentElement.style.setProperty("--qag-fleet-h", bar.offsetHeight + "px");
      panelEl.style.top = bar.offsetHeight + 8 + "px";
    }
    layout();
    window.addEventListener("resize", layout);

    function reveal(container, el) {
      if (!container || !el) return;
      container.scrollLeft = Math.max(0, el.offsetLeft - (container.clientWidth - el.offsetWidth) / 2);
    }
    reveal(root.querySelector(".tabs"), root.querySelector(".tab[aria-selected='true']"));
    reveal(pillsEl, root.querySelector(".pill.active"));

    root.querySelectorAll(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var i = Number(tab.getAttribute("data-g"));
        root.querySelectorAll(".tab").forEach(function (t) {
          t.setAttribute("aria-selected", String(t === tab));
        });
        pillsEl.innerHTML = pills(i);
        pillsEl.scrollLeft = 0;
        reveal(root.querySelector(".tabs"), tab);
      });
    });

    function toggle(open) {
      panelEl.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggle(!panelEl.classList.contains("open"));
    });
    document.addEventListener("click", function (e) {
      if (!mount.contains(e.target)) toggle(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { toggle(false); btn.focus(); }
    });
  }

  if (document.body) install();
  else document.addEventListener("DOMContentLoaded", install);
})();
