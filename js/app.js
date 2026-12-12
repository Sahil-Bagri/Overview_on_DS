const P = window.GUIDE_DATA;
const $ = (s) => document.querySelector(s),
  w = $("#w"),
  cEl = $("#c");
const S = (() => {
  try {
    return JSON.parse(localStorage.getItem("rg") || "{}");
  } catch (e) {
    return {};
  }
})();
S.done = S.done || {};
S.star = S.star || {};
S.fs = S.fs || 17;
const save = () => {
  try {
    localStorage.setItem("rg", JSON.stringify(S));
  } catch (e) {}
};
const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const R = (r) =>
  r
    .map(([t, s]) =>
      s == "c"
        ? "<code>" + esc(t) + "</code>"
        : s == "b"
          ? "<strong>" + esc(t) + "</strong>"
          : s == "i"
            ? "<em>" + esc(t) + "</em>"
            : esc(t),
    )
    .join("");
const spk = (t) =>
  t
    .replace(/\*\*/g, " to the power ")
    .replace(/==/g, " equals ")
    .replace(/!=/g, " not equal to ")
    .replace(/->|→/g, " to ")
    .replace(/<=/g, " less than or equal to ")
    .replace(/>=/g, " greater than or equal to ")
    .replace(/[_`#]/g, " ")
    .replace(/\bO\(([^)]*)\)/g, "big O of $1")
    .replace(/H₀/g, "H naught")
    .replace(/H₁/g, "H one")
    .replace(/\s+/g, " ")
    .trim();
const RT = (r) => spk(r.map((x) => x[0]).join(""));
const lab = (r) => r[0] && r[0][1] == "b" && /^(EQ|Q|PS|ST)\d+\./.test(r[0][0]);
let cur = null,
  units = [],
  ui = -1,
  playing = false,
  tok = 0,
  voices = [],
  lastHit = null;
const grpShort = (p) =>
  /^Block \d/.test(p.group)
    ? "Notes"
    : /^Question Bank/.test(p.group)
      ? "Practice questions"
      : /^Supplement/.test(p.group)
        ? "Extra notes"
        : /^Extra Practice/.test(p.group)
          ? "More questions"
          : /^Practice Task/.test(p.group)
            ? "Solutions"
            : p.group;
const TOP = [
  ["Python & programming", (p) => p.blk == "1" && !/DSA|Part A/.test(p.title)],
  [
    "Data structures & algorithms",
    (p) => /Data Structures|Part A/.test(p.title) || /DSA/.test(p.title),
  ],
  ["Databases (SQL & NoSQL)", (p) => p.blk == "2"],
  ["Statistics & analytics", (p) => p.blk == "3"],
  ["Machine learning", (p) => p.blk == "4"],
  ["Deep learning, vision, NLP & time series", (p) => p.blk == "5"],
  ["Hugging Face & LangChain", (p) => /Hugging Face|LangChain/.test(p.title)],
  ["Cloud technology", (p) => p.blk == "6" || /Cloud/.test(p.title)],
  [
    "Revision plans, formulas & checklists",
    (p) => /Revision|Formula|Checklist|Mini-Project|Scoring/.test(p.title),
  ],
];
function nav(q) {
  const n = $("#nav");
  let h =
    '<input id="sq" placeholder="Search the whole guide…" value="' +
    esc(q || "") +
    '"><div class="prog">' +
    Object.keys(S.done).length +
    " of " +
    P.length +
    " pages marked done</div>";
  h +=
    '<a href="#topics" class="' +
    (location.hash == "#topics" ? "on" : "") +
    '">🗂 Topic hub</a><a href="#starred" class="' +
    (location.hash == "#starred" ? "on" : "") +
    '">★ My starred points</a>';
  let g = "";
  P.forEach((p) => {
    if (p.group != g) {
      g = p.group;
      h += "<h4>" + esc(g) + "</h4>";
    }
    h +=
      '<a href="#' +
      p.id +
      '" class="' +
      (cur && cur.id == p.id ? "on" : "") +
      '"><span>' +
      esc(p.title) +
      '</span><span class="d">' +
      (S.done[p.id] ? "✓" : "") +
      "</span></a>";
  });
  n.innerHTML = h;
  const s = $("#sq");
  s.oninput = () => search(s.value);
}
function search(q) {
  q = q.trim();
  if (q.length < 2) {
    route();
    return;
  }
  stopS();
  const ql = q.toLowerCase(),
    out = [];
  P.forEach((p) =>
    p.items.forEach((it, i) => {
      const t = txt(it);
      if (t.toLowerCase().includes(ql)) out.push([p, i, t]);
    }),
  );
  const re = new RegExp(
    "(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")",
    "ig",
  );
  w.innerHTML =
    "<h1>Search: “" +
    esc(q) +
    "”</h1><p>" +
    out.length +
    " matches" +
    (out.length > 60 ? " (showing 60)" : "") +
    "</p>" +
    out
      .slice(0, 60)
      .map(([p, i, t]) => {
        const k = t.toLowerCase().indexOf(ql),
          sn = t.slice(Math.max(0, k - 70), k + 130);
        return (
          '<a class="hit" href="#' +
          p.id +
          '" data-i="' +
          i +
          '"><small>' +
          esc(p.group) +
          " › " +
          esc(p.title) +
          "</small><br>" +
          esc(sn).replace(re, "<mark>$1</mark>") +
          "</a>"
        );
      })
      .join("");
  w.querySelectorAll(".hit").forEach(
    (a) =>
      (a.onclick = () => {
        lastHit = +a.dataset.i;
        $("#sq").value = "";
      }),
  );
  units = [];
}
function txt(it) {
  return it.t == "h"
    ? it.x
    : it.t == "p"
      ? it.r.map((x) => x[0]).join("")
      : it.t == "ul"
        ? it.i.map((r) => r.map((x) => x[0]).join("")).join(" ")
        : it.t == "code"
          ? it.x
          : it.rows
              .map((r) => r.map((c) => c.map((x) => x[0]).join("")).join(" | "))
              .join(" ");
}
function item(it, k) {
  const key = cur.id + ":" + k;
  const st =
    '<button class="st' +
    (S.star[key] ? " on" : "") +
    '" data-k="' +
    key +
    '" title="Star this">' +
    (S.star[key] ? "★" : "☆") +
    "</button>";
  if (it.t == "h")
    return (
      "<h" +
      it.lv +
      ' data-u data-s="' +
      esc(spk(it.x)) +
      '" data-k="' +
      key +
      '">' +
      esc(it.x) +
      "</h" +
      it.lv +
      ">"
    );
  if (it.t == "p")
    return (
      '<p data-u data-s="' +
      esc(RT(it.r)) +
      '" data-k="' +
      key +
      '" data-i="' +
      k +
      '">' +
      R(it.r) +
      st +
      "</p>"
    );
  if (it.t == "ul")
    return (
      "<ul>" +
      it.i
        .map(
          (r, j) =>
            '<li data-u data-s="' +
            esc(RT(r)) +
            '" data-k="' +
            key +
            "." +
            j +
            '">' +
            R(r) +
            "</li>",
        )
        .join("") +
      "</ul>"
    );
  if (it.t == "code")
    return (
      '<pre data-u data-code data-s="' +
      esc(spk(it.x)) +
      '" data-i="' +
      k +
      '"><code>' +
      esc(it.x) +
      '</code><button class="cp">Copy</button></pre>'
    );
  const hd = it.rows[0].map((c) => RT(c));
  return (
    '<div class="tw"><table><thead><tr>' +
    it.rows[0].map((c) => "<th>" + R(c) + "</th>").join("") +
    "</tr></thead><tbody>" +
    it.rows
      .slice(1)
      .map(
        (r, ri) =>
          '<tr data-u data-s="' +
          esc(
            r
              .map(
                (c, j) => (hd[j] && r.length > 1 ? hd[j] + ": " : "") + RT(c),
              )
              .join(". "),
          ) +
          '">' +
          r.map((c) => "<td>" + R(c) + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</tbody></table></div>"
  );
}
function split(items) {
  const o = [];
  items.forEach((it, k) => {
    if (it.t == "p" && lab(it.r)) {
      const j = it.r.findIndex(
        (x, i) => i > 0 && x[1] == "b" && /^(Answer|A):/.test(x[0].trim()),
      );
      if (j > 0) {
        o.push({ it: { t: "p", r: it.r.slice(0, j) }, k, q: 1 });
        o.push({ it: { t: "p", r: it.r.slice(j) }, k: k + ".a" });
        return;
      }
      o.push({ it: it, k, q: 1 });
    } else o.push({ it, k });
  });
  return o;
}
function page(p, focus) {
  cur = p;
  stopS();
  const L = split(p.items);
  let h =
    '<span class="chip">' +
    esc(p.group) +
    "</span><h1>" +
    esc(p.title) +
    "</h1>";
  h +=
    '<div class="ctr"><button class="pri" id="lp">🔊 Listen to this page</button><button class="sec" id="dn">' +
    (S.done[p.id] ? "✓ Marked as done" : "Mark as done") +
    "</button></div>";
  h += exp(p);
  let open = false;
  L.forEach(({ it, k, q }) => {
    if (q) {
      if (open) h += "</div></div>";
      open = true;
      h +=
        '<section class="qa' +
        ($("#qz").checked ? " hid" : "") +
        '"><div class="q">' +
        item(it, k) +
        '</div><button class="rv">Show answer</button><div class="ans">';
      return;
    }
    if (
      open &&
      (it.t == "h" ||
        (it.t == "p" &&
          it.r[0][1] == "b" &&
          /^(Practice|Version note)/.test(it.r[0][0])))
    ) {
      h += "</div></section>";
      open = false;
    }
    h += item(it, k);
  });
  if (open) h += "</div></section>";
  if (p.id == P[0].id) h += hub();
  const i = P.indexOf(p);
  h +=
    '<div class="pn"><a href="#' +
    (P[i - 1] || p).id +
    '">' +
    (i ? "← " + esc(P[i - 1].title) : "") +
    '</a><a href="#' +
    (P[i + 1] || p).id +
    '" style="text-align:right">' +
    (P[i + 1] ? esc(P[i + 1].title) + " →" : "") +
    "</a></div>";
  w.innerHTML = h;
  wire();
  cEl.scrollTop = 0;
  nav();
  collect();
  if (focus != null) {
    const e = w.querySelector('[data-i="' + focus + '"]');
    if (e) {
      e.scrollIntoView({ block: "center" });
      e.classList.add("cur");
      setTimeout(() => e.classList.remove("cur"), 2500);
    }
  }
}
const EXP = {
  1.1: [
    [
      "Class and object: blueprint and house",
      [
        "A class is a blueprint. An object is one real thing built from that blueprint. One house plan (class) can build many houses (objects), each with its own colour and owner.",
        "Attributes are the data an object remembers (name, balance). Methods are the actions it can do (deposit, withdraw). __init__ is the constructor: it runs automatically when you build the object, and self means “this particular object”.",
      ],
      "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner        # attribute\n        self.balance = balance\n    def deposit(self, amount):    # method\n        self.balance += amount\n\na = BankAccount('Asha')   # object 1\nb = BankAccount('Ravi')   # object 2\na.deposit(500)            # only a changes\nprint(a.balance, b.balance)  # 500 0",
    ],
    [
      "Recursion: Russian dolls",
      [
        "Open a doll, find a smaller doll, open it, and repeat until you reach the tiny solid one. The solid doll is the base case (the stopping point). Opening a smaller doll is the recursive case. Without a base case the function never stops and Python raises a RecursionError.",
        "Think of it as: do one small step, then trust the same function to solve the rest.",
      ],
      "def factorial(n):\n    if n == 0:          # base case\n        return 1\n    return n * factorial(n - 1)   # smaller problem\n\n# factorial(3) = 3 * factorial(2) = 3 * 2 * factorial(1) = 3 * 2 * 1 * 1 = 6",
    ],
  ],
  1.2: [
    [
      "Comprehension and lambda: shortcuts",
      [
        "A list comprehension is a loop squeezed into one line: [what to keep, for each item, optional condition]. A lambda is a tiny function with no name, written inline.",
      ],
      "squares = [x**2 for x in range(10) if x % 2 == 0]\n# read it as: x squared, for each x in 0..9, only if x is even -> [0, 4, 16, 36, 64]\n\ndouble = lambda x: x * 2     # same as def double(x): return x * 2\nsorted(['bb','a','ccc'], key=lambda s: len(s))  # sort by length",
    ],
  ],
  2.1: [
    [
      "WHERE: filter rows before grouping",
      [
        "Imagine a table as a spreadsheet. WHERE keeps only the rows that pass a test, like hiding every row that does not match. It works on single rows and runs before GROUP BY.",
      ],
      "SELECT name, city FROM Students\nWHERE marks > 70 AND city = 'Delhi';\n-- only rows with marks above 70 AND city Delhi survive",
    ],
    [
      "GROUP BY and HAVING: bundle, then filter bundles",
      [
        "GROUP BY puts rows with the same value into one bundle and lets you count or average each bundle. HAVING then filters the bundles, because WHERE cannot see totals that do not exist yet.",
        "Order to remember: FROM, WHERE (rows), GROUP BY (bundles), HAVING (bundles), SELECT, ORDER BY.",
      ],
      "SELECT city, COUNT(*) AS students, AVG(marks) AS avg_marks\nFROM Students\nWHERE marks >= 40              -- drop failed rows first\nGROUP BY city                  -- one bundle per city\nHAVING COUNT(*) > 5            -- keep cities with more than 5 students\nORDER BY avg_marks DESC;",
    ],
    [
      "JOIN: matching two tables by a shared column",
      [
        "Students has a dept_id and Departments has the department names. A JOIN lines them up using dept_id, like matching name tags to a guest list.",
        "INNER JOIN keeps only matches. LEFT JOIN keeps every row from the left table and fills NULL where there is no match (students without a department still appear).",
      ],
      "SELECT s.name, d.dept_name\nFROM Students s\nINNER JOIN Departments d ON s.dept_id = d.dept_id;\n-- change INNER to LEFT to also see students with no department",
    ],
  ],
  3.1: [
    [
      "Hypothesis test and p-value, step by step",
      [
        "Start by assuming nothing special is happening: this is the null hypothesis H₀ (for example, “the new medicine works no better than the old one”). Collect data. The p-value answers one question: if H₀ were true, how likely is data this extreme just by luck?",
        "A small p-value (below the significance level α, usually 0.05) means the data would be very surprising under H₀, so you reject H₀. A large p-value means you fail to reject it. It does not prove H₀ is true, and it is not the probability that H₀ is true.",
      ],
    ],
  ],
  4.1: [
    [
      "Overfitting and underfitting: the exam analogy",
      [
        "Underfitting is a student who barely studied: fails on practice and real exams (model too simple, high bias). Overfitting is a student who memorised the practice paper word for word: perfect on practice, fails on new questions (model too complex, high variance).",
        "Spot it: high training score but low test score means overfitting. Low on both means underfitting. Fixes for overfitting: more data, simpler model, regularisation, cross-validation, early stopping.",
      ],
    ],
  ],
  5.1: [
    [
      "How a neural network learns, in four steps",
      [
        "1. Forward pass: input numbers flow through layers; each neuron multiplies by weights, adds a bias and applies an activation. The output is a guess.",
        "2. Loss: compare the guess with the true answer. The loss is one number saying how wrong it was.",
        "3. Backpropagation: work backwards to find how much each weight contributed to the error (its gradient).",
        "4. Gradient descent: nudge every weight a small step (the learning rate) in the direction that reduces the loss. Repeat for many batches and epochs until the loss stops falling.",
      ],
    ],
  ],
};
function exp(p) {
  const k = (p.title.match(/^\d\.\d/) || [])[0],
    E = EXP[k];
  if (!E) return "";
  return (
    '<details class="ex" open><summary>💡 Explained simply: ' +
    E.map((e) => e[0].split(":")[0]).join(", ") +
    "</summary>" +
    E.map(
      (e) =>
        '<h4 data-u data-s="' +
        esc(e[0]) +
        '">' +
        esc(e[0]) +
        "</h4>" +
        e[1]
          .map(
            (t) => '<p data-u data-s="' + esc(spk(t)) + '">' + esc(t) + "</p>",
          )
          .join("") +
        (e[2]
          ? '<pre data-u data-code data-s="code example"><code>' +
            esc(e[2]) +
            "</code></pre>"
          : ""),
    ).join("") +
    "</details>"
  );
}
function hub() {
  return "<h2>Jump to a topic</h2>" + topics();
}
function topics() {
  return (
    '<div class="grid">' +
    TOP.map(([n, f]) => {
      const ps = P.filter(f);
      return (
        '<div class="card"><b>' +
        n +
        "</b>" +
        ps
          .map(
            (p) =>
              '<a href="#' +
              p.id +
              '">' +
              esc(p.title) +
              ' <small style="color:var(--mut)">· ' +
              esc(grpShort(p)) +
              "</small></a>",
          )
          .join("") +
        "</div>"
      );
    }).join("") +
    "</div>"
  );
}
function collect() {
  units = [...w.querySelectorAll("[data-u]")];
}
function wire() {
  const ps = w.querySelectorAll(".qa");
  ps.forEach(
    (q) => (q.querySelector(".rv").onclick = () => q.classList.remove("hid")),
  );
  const l = $("#lp");
  if (l)
    l.onclick = () => {
      collect();
      go(0);
    };
  const d = $("#dn");
  if (d)
    d.onclick = () => {
      S.done[cur.id] = !S.done[cur.id];
      if (!S.done[cur.id]) delete S.done[cur.id];
      save();
      d.textContent = S.done[cur.id] ? "✓ Marked as done" : "Mark as done";
      nav();
    };
}
w.addEventListener("click", (e) => {
  const b = e.target.closest(".st");
  if (b) {
    e.stopPropagation();
    const k = b.dataset.k;
    if (S.star[k]) delete S.star[k];
    else S.star[k] = 1;
    save();
    b.classList.toggle("on");
    b.textContent = S.star[k] ? "★" : "☆";
    return;
  }
  const cp = e.target.closest(".cp");
  if (cp) {
    navigator.clipboard &&
      navigator.clipboard
        .writeText(cp.parentNode.innerText.replace(/Copy$/, ""))
        .catch(() => {});
    cp.textContent = "Copied";
    setTimeout(() => (cp.textContent = "Copy"), 1200);
    return;
  }
  if (e.target.closest("a,button,input") || String(getSelection()).length > 0)
    return;
  const u = e.target.closest("[data-u]");
  if (u) {
    collect();
    go(units.indexOf(u));
  }
});
function hl() {
  units.forEach((u) => u.classList.remove("cur"));
  const u = units[ui];
  if (u) {
    u.classList.add("cur");
    u.scrollIntoView({ block: "center", behavior: "smooth" });
    $("#now").textContent = u.dataset.s.slice(0, 90);
  }
}
function stopS() {
  tok++;
  try {
    speechSynthesis.cancel();
  } catch (e) {}
  playing = false;
  $("#pp").textContent = "▶";
}
function chunks(t) {
  const o = [];
  let b = "";
  (t.match(/[^.!?;:]+[.!?;:]*\s*/g) || [t]).forEach((s) => {
    if ((b + s).length > 180 && b) {
      o.push(b);
      b = s;
    } else b += s;
  });
  if (b) o.push(b);
  return o;
}
function go(i) {
  if (!("speechSynthesis" in window)) {
    $("#now").textContent = "Your browser doesn’t support text-to-speech.";
    return;
  }
  collect();
  const vis = units.filter((u) => u.offsetParent !== null);
  units = vis;
  if (i < 0) i = 0;
  if (i >= units.length) {
    if ($("#ct").checked) {
      const k = P.indexOf(cur);
      if (P[k + 1]) {
        S.auto = 1;
        location.hash = P[k + 1].id;
        return;
      }
    }
    stopS();
    ui = -1;
    hl();
    return;
  }
  tok++;
  const my = tok;
  try {
    speechSynthesis.cancel();
  } catch (e) {}
  ui = i;
  playing = true;
  $("#pp").textContent = "⏸";
  hl();
  const u = units[i];
  let t = u.dataset.s;
  if (u.hasAttribute("data-code") && !$("#ca").checked)
    t = "Code example. Read it on screen.";
  const cs = chunks(t);
  let n = 0;
  const nextC = () => {
    if (my != tok) return;
    if (n >= cs.length) {
      go(i + 1);
      return;
    }
    const m = new SpeechSynthesisUtterance(cs[n++]);
    const v = voices.find((v) => v.name == S.voice);
    if (v) {
      m.voice = v;
      m.lang = v.lang;
    } else m.lang = "en-IN";
    m.rate = +$("#rt").value;
    m.onend = nextC;
    m.onerror = (ev) => {
      if (my == tok && ev.error != "canceled" && ev.error != "interrupted")
        nextC();
    };
    speechSynthesis.speak(m);
  };
  setTimeout(() => {
    if (my == tok) nextC();
  }, 60);
}
$("#pp").onclick = () => {
  collect();
  if (playing) {
    const k = ui;
    stopS();
    ui = k;
  } else go(Math.max(ui, 0));
};
$("#nx").onclick = () => {
  collect();
  go((ui < 0 ? 0 : ui) + 1);
};
$("#pv").onclick = () => {
  collect();
  go((ui < 0 ? 0 : ui) - 1);
};
$("#rt").onchange = () => {
  S.rate = $("#rt").value;
  save();
  if (playing) go(ui);
};
$("#ca").onchange = () => {
  S.code = $("#ca").checked;
  save();
};
$("#ct").onchange = () => {
  S.cont = $("#ct").checked;
  save();
};
$("#qz").onchange = () => {
  S.quiz = $("#qz").checked;
  save();
  w.querySelectorAll(".qa").forEach((q) =>
    q.classList.toggle("hid", $("#qz").checked),
  );
  collect();
};
function loadV() {
  voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  voices.sort(
    (a, b) =>
      /en-IN/i.test(b.lang) - /en-IN/i.test(a.lang) ||
      a.name.localeCompare(b.name),
  );
  $("#vc").innerHTML = voices.length
    ? voices
        .map(
          (v) =>
            '<option value="' +
            esc(v.name) +
            '">' +
            esc(v.name) +
            " (" +
            v.lang +
            ")</option>",
        )
        .join("")
    : "<option>Default voice</option>";
  if (S.voice && voices.some((v) => v.name == S.voice))
    $("#vc").value = S.voice;
  else if (voices[0]) S.voice = voices[0].name;
}
try {
  loadV();
  speechSynthesis.onvoiceschanged = loadV;
} catch (e) {}
$("#vc").onchange = () => {
  S.voice = $("#vc").value;
  save();
  if (playing) go(ui);
};
function applyFs() {
  document.documentElement.style.setProperty("--fs", S.fs + "px");
}
$("#fp").onclick = () => {
  S.fs = Math.min(26, S.fs + 1);
  applyFs();
  save();
};
$("#fm").onclick = () => {
  S.fs = Math.max(13, S.fs - 1);
  applyFs();
  save();
};
$("#th").onclick = () => {
  const d = document.documentElement,
    dark = d.dataset.theme
      ? d.dataset.theme == "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
  d.dataset.theme = dark ? "light" : "dark";
  S.theme = d.dataset.theme;
  save();
};
$("#menu").onclick = () => $("#nav").classList.toggle("open");
function starred() {
  cur = null;
  stopS();
  let h = "<h1>★ My starred points</h1>";
  let n = 0;
  P.forEach((p) =>
    p.items.forEach((it, k) => {
      const key = p.id + ":" + k;
      if (S.star[key] && (it.t == "p" || it.t == "h")) {
        n++;
        const t = txt(it);
        h +=
          '<a class="hit" href="#' +
          p.id +
          '" data-i="' +
          k +
          '"><small>' +
          esc(p.title) +
          "</small><br>" +
          esc(t.slice(0, 400)) +
          "</a>";
      }
    }),
  );
  w.innerHTML =
    h +
    (n
      ? ""
      : "<p>Nothing starred yet. Hover over a paragraph (or tap it on a phone, then use the ☆ at its right edge) to star it.</p>");
  w.querySelectorAll(".hit").forEach(
    (a) =>
      (a.onclick = () => {
        lastHit = +a.dataset.i;
      }),
  );
  units = [];
  nav();
}
function route() {
  $("#nav").classList.remove("open");
  const id = location.hash.slice(1);
  if (id == "starred") {
    starred();
    return;
  }
  if (id == "topics") {
    cur = null;
    stopS();
    w.innerHTML =
      "<h1>Topic hub</h1><p>Every topic gathers its notes, practice questions, extra notes and solutions in one place.</p>" +
      topics();
    units = [];
    nav();
    return;
  }
  const p = P.find((x) => x.id == id) || P[0];
  const f = lastHit;
  lastHit = null;
  const auto = S.auto;
  S.auto = 0;
  page(p, f);
  if (auto) {
    collect();
    setTimeout(() => go(0), 200);
  }
}
addEventListener("hashchange", route);
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input,select") || e.code != "Space") return;
  e.preventDefault();
  $("#pp").click();
});
(function init() {
  S.rate && ($("#rt").value = S.rate);
  $("#ca").checked = !!S.code;
  $("#qz").checked = !!S.quiz;
  if (S.cont === false) $("#ct").checked = false;
  if (S.theme) document.documentElement.dataset.theme = S.theme;
  applyFs();
  route();
})();
