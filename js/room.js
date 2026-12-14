// Fills an inner page from window.SITE (js/data.js).
(() => {
  const S = window.SITE;
  const room = document.body.dataset.room;
  const root = document.getElementById("content");

  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of kids.flat()) {
      if (c == null || c === false) continue;
      n.append(c.nodeType ? c : String(c));
    }
    return n;
  }
  const ext = (href) => (/^https?:/.test(href) ? { href, target: "_blank", rel: "noopener" } : { href });

  /* ---------- Codeforces: a live card read from the public API ----------
     Codeforces allows one API call per ~2 s, so calls are spaced out and the
     result is cached for 15 minutes. Nothing here is hard-coded: the card
     grows on its own as problems get solved. */
  const CF_RANKS = {
    newbie: "#808080", pupil: "#008000", specialist: "#03a89e", expert: "#0000ff",
    "candidate master": "#a0a", master: "#ff8c00", "international master": "#ff8c00",
    grandmaster: "#f00", "international grandmaster": "#f00", "legendary grandmaster": "#f00",
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function cfFetch(handle) {
    const key = "cf:" + handle;
    try {
      const hit = JSON.parse(localStorage.getItem(key) || "null");
      if (hit && Date.now() - hit.at < 15 * 60 * 1000) return hit.data;
    } catch {}
    const call = async (method, q) => {
      const r = await fetch(`https://codeforces.com/api/${method}?${q}`);
      const j = await r.json();
      if (j.status !== "OK") throw new Error(j.comment || "Codeforces error");
      return j.result;
    };
    const h = encodeURIComponent(handle);
    const info = (await call("user.info", "handles=" + h))[0];
    await sleep(2100);
    const subs = await call("user.status", `handle=${h}&from=1&count=2000`);
    await sleep(2100);
    const contests = await call("user.rating", "handle=" + h);
    const data = { info, subs, contests };
    try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), data })); } catch {}
    return data;
  }

  function codeforcesCard(cf) {
    const url = "https://codeforces.com/profile/" + encodeURIComponent(cf.handle);
    const stat = (k) => el("div", { class: "cf-stat" }, el("b", { "data-k": k }, "—"), el("span", {}, k));
    const WEEKS = 26;
    const grid = el("div", { class: "cf-grid", "aria-hidden": "true" },
      Array.from({ length: WEEKS * 7 }, () => el("i")));
    const note = el("p", { class: "cf-note" }, "Loading live stats from Codeforces…");
    const latest = el("p", { class: "cf-latest" });

    const card = el("section", { class: "cf", "aria-label": "Competitive programming on Codeforces" },
      el("div", { class: "cf-head" },
        el("p", { class: "cf-kicker" }, el("span", { class: "cf-dot" }), "now training"),
        el("h2", {}, "Competitive programming"),
        el("p", { class: "cf-hook" }, `Something new: solving Codeforces problems in ${cf.language || "Rust"}, from day one, in public.`)),
      el("div", { class: "cf-stats" }, stat("Rating"), stat("Rank"), stat("Solved"), stat("Contests")),
      el("div", { class: "cf-activity" },
        el("div", { class: "cf-act-meta" }, el("span", {}, `last ${WEEKS} weeks`), el("span", { class: "cf-streak" })),
        grid),
      latest,
      el("div", { class: "cf-foot" },
        note,
        el("a", { class: "watch", ...ext(url) }, `Follow ${cf.handle} ↗`)));

    const set = (k, v, color) => {
      const b = card.querySelector(`[data-k="${k}"]`);
      b.textContent = v;
      if (color) b.style.color = color;
    };

    cfFetch(cf.handle).then(({ info, subs, contests }) => {
      const ok = subs.filter((s) => s.verdict === "OK");
      const solved = new Map();
      for (const s of ok) {
        const id = `${s.problem.contestId ?? s.problem.problemsetName}-${s.problem.index}`;
        if (!solved.has(id)) solved.set(id, s); // newest first, so the first hit is the latest solve
      }
      const color = CF_RANKS[info.rank] || null;
      set("Rating", info.rating ?? "Unrated", color);
      set("Rank", info.rank ? info.rank.replace(/\b\w/g, (c) => c.toUpperCase()) : "—", color);
      set("Solved", solved.size);
      set("Contests", contests.length);

      // activity grid: one cell per day, darker = more accepted solutions
      const day = (t) => Math.floor(t / 86400);
      const today = day(Date.now() / 1000);
      const perDay = new Map();
      for (const s of ok) perDay.set(day(s.creationTimeSeconds), (perDay.get(day(s.creationTimeSeconds)) || 0) + 1);
      const cells = grid.children;
      for (let i = 0; i < cells.length; i++) {
        const d = today - (cells.length - 1 - i);
        const n = perDay.get(d) || 0;
        cells[i].dataset.l = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : 3;
        if (d === today) cells[i].classList.add("today");
      }
      let streak = 0;
      for (let d = perDay.has(today) ? today : today - 1; perDay.has(d); d--) streak++;
      card.querySelector(".cf-streak").textContent = streak ? `${streak}-day streak` : "";

      const last = [...solved.values()][0];
      if (last) {
        const p = last.problem;
        const href = p.contestId ? `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}` : url;
        latest.replaceChildren("latest solve: ", el("a", ext(href), `${p.contestId ?? ""}${p.index} · ${p.name}`), p.rating ? ` · ${p.rating}` : "");
      }
      note.textContent = solved.size
        ? `Live from Codeforces · ${ok.length} accepted submissions`
        : "Day one. The first accepted solution lands here automatically.";
    }).catch(() => {
      note.textContent = "Couldn't reach Codeforces right now. The profile link still works.";
    });

    return card;
  }

  const render = {
    projects() {
      root.append(
        el("div", { class: "cards" },
          S.projects.map((p) =>
            el("article", { class: "card" },
              el("div", { class: "card-top" },
                el("span", { class: "chip" + (/progress|wip|beta/i.test(p.status) ? " wip" : "") }, p.status),
                el("span", {}, p.year)),
              el("h2", {}, p.name),
              el("p", {}, p.blurb),
              el("ul", { class: "tags" }, p.tags.map((t) => el("li", {}, t))),
              el("div", { class: "card-links" }, (p.links || []).map((l) => el("a", ext(l.href), l.label + " ↗")))
            )
          )
        )
      );
    },

    work() {
      root.append(
        el("ol", { class: "jobs" },
          S.experience.map((j) =>
            el("li", { class: "job" },
              el("div", { class: "period" }, j.period),
              el("div", {},
                el("h2", {}, j.role),
                el("div", { class: "org" }, "@ " + j.org),
                j.note && el("p", { class: "nda" }, j.note),
                el("ul", {}, j.points.map((p) => el("li", {}, p))))
            )
          )
        )
      );
      if (S.education) {
        root.append(
          el("section", { class: "edu" },
            el("h2", {}, "Education"),
            el("p", {}, S.education.degree),
            el("p", { class: "org" }, `${S.education.school} · ${S.education.period}`))
        );
      }
      if (S.certifications?.length) {
        root.append(
          el("section", { class: "edu certs" },
            el("h2", {}, "Certifications"),
            el("ul", {}, S.certifications.map((c) => el("li", {}, c))))
        );
      }
    },

    // The Lab: one tab per idea; inside, step through short cards.
    // Keys: ← → move between steps, 1–9 jump to an idea. The idea is kept in the URL (#id).
    lab() {
      if (S.codeforces) root.append(codeforcesCard(S.codeforces));
      const topics = S.lab || [];
      if (!topics.length) return;
      const pad = (n) => String(n).padStart(2, "0");
      let t = Math.max(0, topics.findIndex((x) => "#" + x.id === location.hash));
      let step = 0;

      const tabs = topics.map((x, i) =>
        el("button", {
          type: "button", role: "tab", class: "topic-tab", style: `--tc:${x.color}`, id: "tab-" + x.id,
          onclick: () => pick(i),
        },
          el("span", { class: "tt-num" }, pad(i + 1)),
          el("span", { class: "tt-title" }, x.title),
          el("span", { class: "tt-hook" }, x.hook),
          el("span", { class: "tt-count" }, `${x.steps.length} steps →`)));
      const panel = el("article", { class: "topic", role: "tabpanel", "aria-live": "polite" });
      root.append(el("div", { class: "topic-tabs", role: "tablist", "aria-label": "Ideas" }, tabs), panel);

      function pick(i, keepStep) {
        t = i;
        if (!keepStep) step = 0;
        tabs.forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; });
        history.replaceState(null, "", "#" + topics[i].id);
        draw();
      }

      function draw() {
        const x = topics[t], s = x.steps[step], n = x.steps.length;
        panel.style.setProperty("--tc", x.color);
        panel.setAttribute("aria-labelledby", "tab-" + x.id);
        panel.replaceChildren(
          el("header", { class: "topic-head" },
            el("p", { class: "topic-src" }, "from ", el("a", ext(x.source.href), x.source.title), ` · ${x.source.by}`),
            el("h2", {}, x.title),
            el("p", { class: "topic-hook" }, x.hook)),
          el("ol", { class: "rail" }, x.steps.map((st, i) =>
            el("li", {},
              el("button", {
                type: "button", class: "rail-step" + (i < step ? " seen" : ""), "aria-current": i === step ? "step" : null,
                onclick: () => { step = i; draw(); },
              }, el("b", {}, pad(i + 1)), el("span", {}, st.name))))),
          el("div", { class: "step-card" },
            el("div", { class: "sc-meta" },
              el("span", {}, `STEP ${pad(step + 1)} / ${pad(n)}`),
              el("span", { class: "sc-bar", "aria-hidden": "true" }, el("i", { style: `width:${((step + 1) / n) * 100}%` }))),
            el("h3", {}, s.name),
            el("p", {}, s.blurb),
            el("ul", { class: "tags" }, s.tags.map((tag) => el("li", {}, tag))),
            el("div", { class: "sc-nav" },
              el("button", { type: "button", class: "sc-btn", disabled: step === 0 ? "" : null, onclick: () => go(-1) }, "← prev"),
              step < n - 1
                ? el("button", { type: "button", class: "sc-btn primary", onclick: () => go(1) }, "next →")
                : el("button", { type: "button", class: "sc-btn primary", onclick: () => panel.querySelector(".vision").scrollIntoView({ behavior: "smooth", block: "center" }) }, "the bigger picture ↓"))),
          x.try && el("div", { class: "try" },
            el("span", {}, "try it"),
            el("code", {}, "$ " + x.try),
            el("button", {
              type: "button", class: "copy",
              onclick: (e) => {
                navigator.clipboard?.writeText(x.try).then(
                  () => { e.target.textContent = "copied ✓"; setTimeout(() => (e.target.textContent = "copy"), 1600); },
                  () => {});
              },
            }, "copy")),
          el("section", { class: "vision" },
            el("h2", {}, "the bigger picture"),
            el("p", {}, x.vision),
            el("a", { class: "watch", ...ext(x.source.href) }, `${x.source.cta || "Learn more"} ↗`))
        );
      }

      function go(d) {
        const n = topics[t].steps.length;
        step = Math.min(n - 1, Math.max(0, step + d));
        draw();
      }

      addEventListener("keydown", (e) => {
        if (e.target.closest("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        else if (/^[1-9]$/.test(e.key) && topics[+e.key - 1]) pick(+e.key - 1);
      });
      addEventListener("hashchange", () => {
        const i = topics.findIndex((x) => "#" + x.id === location.hash);
        if (i >= 0 && i !== t) pick(i);
      });

      pick(t);
    },

    toolkit() {
      let i = 0;
      const tilt = () => `--r:${[-2, 1.5, -1, 2, 0.5, -1.5][i++ % 6]}deg`;
      root.append(
        el("div", { class: "groups" },
          S.toolkit.map((g) =>
            el("section", { class: "group" },
              el("h2", {}, g.group),
              el("ul", { class: "stickers" }, g.items.map((t) => el("li", { style: tilt() }, t))))
          )
        )
      );
    },

    contact() {
      const name = el("input", { id: "c-name", autocomplete: "name", placeholder: "Your name" });
      const msg = el("textarea", { id: "c-msg", placeholder: "What are we building?" });
      root.append(
        el("div", { class: "letter" },
          el("h2", {}, "Let’s build something."),
          el("p", {}, "Have a product idea, an integration that keeps breaking, or a role you think I’d fit? Write to me — I reply to everything."),
          el("a", { class: "mail-btn", href: "mailto:" + S.email }, S.email),
          el("ul", { class: "details", "aria-label": "Contact details" },
            [
              S.phone && { k: "Phone", v: S.phone, href: "tel:" + S.phone.replace(/[^\d+]/g, "") },
              { k: "Email", v: S.email, href: "mailto:" + S.email },
              ...S.links.map((l) => ({ k: l.label, v: l.handle || l.href.replace(/^https?:\/\/(www\.)?/, ""), href: l.href })),
            ].filter(Boolean).map((d) => el("li", {}, el("span", {}, d.k), el("a", ext(d.href), d.v)))),
          el("form", {
              class: "compose",
              onsubmit: (e) => {
                e.preventDefault();
                const subject = encodeURIComponent("Hello from " + (name.value.trim() || "your website"));
                const body = encodeURIComponent(msg.value);
                location.href = `mailto:${S.email}?subject=${subject}&body=${body}`;
              },
            },
            el("label", { for: "c-name" }, "from:"), name,
            el("label", { for: "c-msg" }, "message:"), msg,
            el("button", { type: "submit" }, "Send via email →"))
        )
      );
    },
  };

  render[room]?.();

  // Footer on every inner page: the social links between name and year.
  const foot = document.querySelector(".room-foot");
  if (foot && S.links?.length) {
    foot.children[0]?.after(
      el("nav", { class: "foot-links", "aria-label": "Elsewhere" },
        S.links.map((l) => el("a", { ...ext(l.href), title: l.handle ? `${l.label} · ${l.handle}` : l.label }, l.label === "X / Twitter" ? "X" : l.label))));
  }

  // Esc closes the box and goes back to the stack.
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !e.target.closest("input, textarea")) location.href = "index.html";
  });
})();
