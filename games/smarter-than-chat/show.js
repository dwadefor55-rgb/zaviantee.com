(() => {
  // art.mjs
  var ink = "#191935";
  var striped = 'stroke="' + ink + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  function player(team, mood = "idle") {
    const pencil = team === 0;
    const body = pencil ? `<g transform="rotate(9 130 154)">
<path fill="#ffbc41" d="M66 218V87L119 7l55 80v131Z"/>
<path fill="#ffdcb0" d="M66 87l53-80 55 80q-12-16-27 0-23-17-48 0-18-16-33 0"/>
<path fill="#201d32" d="M100 36l19-29 19 29q-18-8-38 0"/>
<path fill="#f5892c" stroke="none" d="M147 90l15-6 9 6v125h-24Z"/>
<path fill="#ffdf59" stroke="none" d="M71 90q8-14 24 0v124H71"/>
<path fill="#a4bbce" d="M64 191h113v30H64Z"/><path d="M67 201h107m-107 10h107" fill="none" stroke-width="2"/>
<path fill="#ff7769" d="M67 221h107v14q0 12-12 12H79q-12 0-12-12Z"/>
</g>` : `<g transform="rotate(-9 130 154)">
<path fill="#8961fd" d="M43 122q0-34 32-34h111q34 0 34 34v66q0 30-33 30h-27l-4 25-35-25H75q-32 0-32-32Z"/>
<path fill="#c2a5ff" d="M32 109q0-34 32-34h112q32 0 32 34v65q0 32-33 32h-31l-1 24-35-24H64q-32 0-32-32Z"/>
<path d="M46 117v-9q0-18 18-18h60" fill="none" stroke="#f2e5ff" stroke-width="7"/>
<path d="M93 72q-13-27-42-18 18-25 44-12-8-27 22-31-6 21 11 26 29-22 51 4-30 1-35 32" fill="#8961fd"/>
</g>`;
    const eyes = mood === "lose" ? '<path d="M85 119l22 22m-22 0 22-22m26 0 22 22m-22 0 22-22"/>' : mood === "win" ? '<path d="M83 139q12-30 26 0m20 0q12-30 26 0"/>' : '<g fill="#fffdf5"><ellipse cx="101" cy="130" rx="17" ry="24"/><ellipse cx="139" cy="130" rx="17" ry="24"/><g fill="' + ink + '" stroke="none"><ellipse cx="107" cy="135" rx="8" ry="13"/><ellipse cx="145" cy="135" rx="8" ry="13"/></g><path d="M79 105l35 12m13 0 34-14" stroke-width="8"/></g>';
    return `<svg class="mascot t${team} ${mood}" viewBox="0 0 270 315" aria-hidden="true" overflow="visible">
<g ${striped} fill="none" transform="${pencil ? "" : "translate(270 0) scale(-1 1)"}">
<ellipse cx="127" cy="297" rx="97" ry="10" fill="#1c173a" opacity=".13" stroke="none"/>
<path d="M105 202q4 43-37 79m77-78 37 77" stroke-width="14"/>
<g fill="${pencil ? "#e94b32" : "#7852dc"}"><path d="M33 288q0-29 40-24l14 21-1 12H27Z"/><path d="M157 288l15-24q38-4 47 23l2 10h-66Z"/><path d="M28 287h58v11H25Zm128 0h65v11h-67Z" fill="#fff"/></g>
<g class="bob">
<path d="M87 169Q5 160 37 217m134-45q52 31 64-18" stroke-width="12"/>
<path fill="#fffef9" d="M19 207q13-9 31-6l9 10q16 15 0 22-1 15-17 10-19 3-23-14l6-10Z"/>
${body}
<g class="eyes" transform="translate(${pencil ? "3" : "-8"} 0)">${eyes}</g>
<g transform="translate(${pencil ? "3" : "-8"} 0)">
<path d="${mood === "lose" ? "M99 175q21-33 43 0Z" : mood === "win" ? "M94 154h51q-20 53-51 0Z" : "M98 161q25 4 46-9-7 36-46 9Z"}" fill="${mood === "win" ? "#ed5d53" : "#fff"}" stroke-width="4"/>
<path stroke="#ea6356" d="M80 150l-4 5m11-4-4 6m70-6-3 6m11-7-4 6" stroke-width="3"/></g>
<g class="fist" fill="#fffefa"><path d="M208 158q-15-4-7-16l9-9q-5-13 9-15 2-14 17-11 6-9 16 1 22 14 10 38l-13 17-3 8-39-6Z"/><path d="M210 133q23-5 26 9t-16 6m0-30 6 15m10-26 5 22m10-16 3 14" fill="none" stroke-width="3.5"/></g>
</g></g></svg>`;
  }
  var icons = ["M6 13h14M13 6v14m14-7h14M7 29l12 12M7 41l12-12m14 0v.1m0 12v.1m-7-6h14", "M16 4h16m-13 0v14L6 38q-1 5 5 5h26q6 0 5-5L29 18V4M14 28q5-3 10 0t10 0M22 35h.1", "M44 24A20 20 0 1 1 4 24a20 20 0 1 1 40 0M4 24h40M24 4q-17 20 0 40 17-20 0-40M8 12h32M8 36h32", "M24 12Q13 6 3 8v31q12-2 21 4 12-6 21-4V8q-12-2-21 4v31M9 18l9 2M9 26l9 2M30 20l9-2M30 28l9-2", "M3 16 24 4l21 12ZM5 42h38M8 36h32M12 22v13m12-13v13m12-13v13"].map((d) => '<svg viewBox="0 0 48 48" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="' + d + '"/></svg>');

  // engine.mjs
  var subjects = ["Math", "Science", "Geography", "English", "History"];
  var pick = (a) => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) {
    a = [...a];
    for (let i = a.length - 1; i; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function init(n, used = {}) {
    if (![5, 10, 15, 20, 25].includes(n)) throw Error("Invalid length");
    return { n, used, round: 0, results: [], score: [0, 0], selected: [], stage: "select", grade: 1, options: [0, 1, 2, 3, 4], deadline: 0 };
  }
  function select(s2, t) {
    s2.grade = Math.min(5, 1 + Math.floor(s2.round * 5 / s2.n));
    s2.options = subjects.map((_, i) => i).filter((i) => !s2.selected.includes(s2.grade + ":" + i));
    s2.stage = s2.round % 2 ? "poll" : "select";
    s2.runoff = false;
    if (s2.stage === "poll") start(s2, t, 15);
  }
  function start(s2, t, seconds) {
    s2.opened = t;
    s2.deadline = t + seconds * 1e3;
    s2.votes = {};
    s2.count = 0;
    s2.leads = {};
    s2.tally = [0, 0, 0, 0, 0];
  }
  function draw(s2, i, bank) {
    s2.subject = i;
    s2.selected.push(s2.grade + ":" + i);
    s2.stage = "question";
    s2.deadline = 0;
    s2.runoff = false;
    const pool = bank.filter((q2) => q2.g === s2.grade && q2.i === i), key = s2.grade + ":" + i;
    let history2 = s2.used[key] ??= [];
    let left = pool.filter((q2) => !history2.includes(q2.id));
    if (!left.length) {
      s2.used[key] = history2 = history2.slice(-1);
      left = pool.filter((q2) => !history2.includes(q2.id));
    }
    const recent = history2.slice(-16).map((id) => pool.find((q2) => q2.id === id)?.family);
    let varied = left.filter((q2) => !recent.includes(q2.family));
    let q = pick(varied.length ? varied : left);
    history2.push(q.id);
    s2.q = q.text;
    s2.choices = shuffle(q.answers);
    s2.correct = s2.choices.indexOf(q.answers[0]);
    s2.why = q.why;
    s2.options = [0, 1, 2, 3];
    s2.value = s2.round >= s2.n ? 1e3 : s2.grade * 100;
    delete s2.z;
    delete s2.chat;
    delete s2.win;
    s2.count = 0;
  }
  function vote(s2, user, i, t) {
    if (!s2.deadline || t < s2.opened || t >= s2.deadline || !s2.options.includes(i) || Object.hasOwn(s2.votes, user)) return false;
    s2.votes[user] = i;
    s2.leads[i] = ++s2.count;
    s2.tally[i]++;
    return true;
  }
  function step(s2, action, i, t, bank) {
    const phase = s2.stage;
    if (action === "choose" && phase === "select" && s2.options.includes(i)) draw(s2, i, bank);
    else if (action === "answer" && phase === "question" && s2.options.includes(i)) {
      s2.z = i;
      s2.stage = "vote";
      start(s2, t, 25);
    } else if (action === "restart" && s2.deadline) {
      start(s2, t, s2.runoff ? 10 : phase === "vote" ? 25 : 15);
    } else if (action === "tick" && s2.deadline && t >= s2.deadline) {
      let max = Math.max(...s2.options.map((k) => s2.tally[k]));
      let winners = s2.options.filter((k) => s2.tally[k] === max);
      if (max && winners.length > 1 && !s2.runoff) {
        s2.runoff = true;
        s2.options = winners;
        start(s2, t, 10);
        return;
      }
      let winner = max ? winners.sort((a, b) => s2.leads[a] - s2.leads[b])[0] : -1;
      s2.deadline = 0;
      if (phase === "poll") {
        draw(s2, winner < 0 ? pick(s2.options) : winner, bank);
        return;
      }
      s2.chat = winner;
      s2.stage = "reveal";
      s2.win = [s2.z === s2.correct, s2.chat === s2.correct];
      s2.win.forEach((w, j) => s2.score[j] += w ? s2.value : 0);
      s2.results.push({ subject: s2.subject, win: s2.win });
    } else if (action === "next" && phase === "reveal") {
      s2.round++;
      if (s2.round < s2.n) select(s2, t);
      else if (s2.round === s2.n || s2.score[0] === s2.score[1]) {
        s2.grade = 5;
        draw(s2, pick([0, 1, 2, 3, 4]), bank);
      } else {
        s2.stage = "report";
        s2.ended = t;
      }
    } else throw Error("That round has changed.");
  }
  function report(s2) {
    return { score: s2.score, results: s2.results, n: s2.n, ended: s2.ended };
  }

  // <stdin>
  var demo = [];
  var config = { url: "https://jexqfseptmwpwjoswxsi.supabase.co/functions/v1/classroom" };
  var $ = (id) => document.getElementById(id);
  var stage = $("stage");
  var dlg = $("dlg");
  var letters = "ABCD";
  var ready = true;
  var local = false;
  var role = local ? "zav" : "viewer";
  var s = null;
  var history = [];
  var offset = 0;
  var version = -1;
  var token = "";
  var busy = false;
  var lastTime = 0;
  var timeout;
  var read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem("classroom:" + k)) ?? d;
    } catch {
      return d;
    }
  };
  var save = (k, v) => {
    try {
      localStorage.setItem("classroom:" + k, JSON.stringify(v));
    } catch {
      message("Browser storage is full. Keep this page open.");
    }
  };
  var esc = (x) => String(x).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  var btn = (a, x, c = "primary", i = "") => '<button class="' + c + '" data-a="' + a + '" data-i="' + i + '">' + x + "</button>";
  function message(x) {
    $("toast").textContent = x;
    clearTimeout(timeout);
    timeout = setTimeout(() => $("toast").textContent = "", 3500);
  }
  function modal(html) {
    dlg.innerHTML = html + "<br>" + btn("close", "Close", "link");
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal();
      else dlg.setAttribute("open", "");
    }
  }
  var audio;
  var muted = read("mute", false);
  var vol = read("music", 0.44);
  var fx = read("effects", 0.42);
  var started = false;
  var groove = "groove.mp3";
  function sound(hz = 550, d = 0.1, type = "sine") {
    if (muted || !audio || !fx) return;
    let o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime;
    o.type = type;
    o.frequency.value = hz;
    v.gain.setValueAtTime(0.16 * fx, t);
    v.gain.exponentialRampToValueAtTime(1e-4, t + d);
    o.connect(v).connect(audio.destination);
    o.start();
    o.stop(t + d);
  }
  var mix;
  var decode;
  var source;
  function music() {
    if (!audio || !started) return;
    if (!mix) {
      mix = audio.createGain();
      mix.gain.value = 0;
      mix.connect(audio.destination);
    }
    mix.gain.setTargetAtTime(muted ? 0 : vol * (s?.stage === "question" ? 0.64 : 1), audio.currentTime, 0.18);
    if (!decode) {
      decode = fetch(groove).then((r) => r.arrayBuffer()).then((b) => audio.decodeAudioData(b)).then((buffer) => {
        source = audio.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopEnd = Math.min(80, buffer.duration);
        source.connect(mix);
        source.start();
      }).catch(() => {
        decode = null;
        message("Music could not load.");
      });
    }
  }
  function unlock() {
    started = true;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!audio && C) audio = new C();
      audio?.resume().catch(() => {
      });
      music();
    } catch {
      audio = null;
    }
  }
  function doors() {
    for (let c of ["door", "door reverse"]) {
      let d = document.createElement("div");
      d.className = c;
      document.body.append(d);
      setTimeout(() => d.remove(), 1150);
    }
  }
  function confetti() {
    for (let i = 0; i < 64; i++) {
      let d = document.createElement("i");
      d.className = "win";
      d.style.cssText = "left:" + Math.random() * 97 + "%;background:" + pick(["#ffdb58", "#ff8461", "#74deca", "#fcf6ea"]) + ";animation-delay:" + Math.random() + "s";
      document.body.append(d);
      setTimeout(() => d.remove(), 4200);
    }
  }
  var ruler = player(0);
  var star = player(1);
  function stats() {
    let wins = history.filter((h) => h.score[0] > h.score[1]).length;
    return "Zav " + wins + " &nbsp; \u2022 &nbsp; " + (local ? "Practice record" : "All-time wins") + " &nbsp; \u2022 &nbsp; Chat " + (history.length - wins);
  }
  function home() {
    return '<div class="intro"><div class="duo">' + ruler + star + '</div><h1><small>ARE YOU</small><strong>SMARTER</strong><em>THAN CHAT?</em></h1></div><div class="row actions">' + (role === "viewer" ? ready ? "<span>Class is out</span>" : "<span>Live games coming soon</span>" : btn("setup", local ? "Play now  \u2192" : "Start class  \u2192")) + btn("history", "Report cards", "link") + '</div><p class="sub">' + (local ? "Practice against simulated chat" : role === "viewer" ? "Watch here when the next game starts." : "Ready to host") + "</p>" + (!local && ready && !token ? btn("login", "Host login", "link") : "");
  }
  function grade(w) {
    return w >= 90 ? "A" : w >= 80 ? "B" : w >= 70 ? "C" : w >= 60 ? "D" : "F";
  }
  function rate(results, j) {
    return results.length ? Math.round(results.filter((r) => r.win[j]).length / results.length * 100) : 0;
  }
  function cards(h) {
    return "<h2>" + (h.score[0] > h.score[1] ? "Zaviantee" : "Chat") + ' wins!</h2><div class="grid">' + ["Zaviantee", "Chat"].map((name, j) => {
      let a = rate(h.results, j);
      return '<div class="card"><b>' + name + " \xB7 " + grade(a) + "</b><p>" + h.score[j] + " pts \xB7 " + a + "% correct</p>" + subjects.map((name2, i) => {
        let rs = h.results.filter((r) => r.subject === i);
        return "<p>" + name2 + " &nbsp; " + (rs.length ? rate(rs, j) + "%" : "\u2014") + "</p>";
      }).join("") + "<p>" + (a === 100 ? "Please teach tomorrow\u2019s class." : a >= 80 ? "Gold star. Save some for the others!" : a >= 60 ? "Promising. Bring your pencil next time." : "See me after recess.") + "</p></div>";
    }).join("") + "</div>";
  }
  function records() {
    let first = history[0], j = first && +(first.score[1] > first.score[0]), streak = 0, best = [0, 0], run = [0, 0], wins = history.flatMap((h) => h.results);
    for (let h of history) {
      let k = +(h.score[1] > h.score[0]);
      run[1 - k] = 0;
      best[k] = Math.max(best[k], ++run[k]);
      if (j === k && streak === run[k] - 1) streak++;
      else j = -1;
    }
    let leader = first && first.score[0] > first.score[1] ? "Zav" : "Chat";
    modal("<h2>Rivalry record</h2><p>" + stats() + "</p>" + (first ? "<p>" + leader + " streak \xD7 " + streak + "</p><p>Best streaks \xB7 " + best.join(" / ") + "</p><p>Accuracy \xB7 " + [0, 1].map((k) => rate(wins, k) + "%").join(" / ") + "</p>" + subjects.map((subject, i) => {
      let rs = wins.filter((r) => r.subject === i);
      return rs.length ? "<p>" + subject + " \xB7 " + [0, 1].map((k) => rate(rs, k) + "%").join(" / ") + "</p>" : "";
    }).join("") + [5, 10, 15, 20, 25].map((n) => {
      let hs = history.filter((h) => h.n === n);
      return hs.length ? "<p>" + n + " rounds \xB7 Best " + [0, 1].map((k) => Math.max(...hs.map((h) => h.score[k]))).join(" / ") + "</p>" : "";
    }).join("") + ["Final exam", "Sudden death"].map((x, l) => {
      let rs = history.flatMap((h) => l ? h.results.slice(h.n + 1) : h.results.slice(h.n, h.n + 1));
      return rs.length ? "<p>" + x + " \xB7 " + [0, 1].map((k) => l ? rs.filter((r) => r.win[k]).length : rate(rs, k) + "%").join(" / ") + "</p>" : "";
    }).join("") + "<hr>" + history.map((h, i) => btn("past", new Date(h.ended).toLocaleDateString() + " \xB7 " + h.score.join(" \u2013 "), "link", i)).join("") : "<p>Finish a game to earn a report card.</p>"));
  }
  function render() {
    $("mode").textContent = local ? "PRACTICE" : s && s.stage !== "report" ? "\u25CF LIVE \xB7 " + role.toUpperCase() : "CLASSROOM";
    document.body.className = (document.body.classList.contains("compact") ? "compact " : "") + (s && s.stage !== "report" ? s.round > s.n ? "death" : s.round === s.n ? "final" : "" : "");
    document.body.dataset.phase = s?.stage || "home";
    let html = "", host = role !== "viewer", zav = role === "zav";
    if (!s) html = home();
    else if (s.stage === "report") html = cards(s) + '<div class="row">' + (host ? btn("setup", "Rematch") : "") + btn("history", "Rivalry history", "link") + btn("home", "Done", "link") + "</div>";
    else {
      let phase = s.stage, reveal = phase === "reveal", poll = phase === "poll", choice = phase === "select", voting = phase === "vote";
      let round = s.round === s.n ? "Final exam" : s.round > s.n ? "Sudden death" : "Round " + (s.round + 1) + " / " + s.n;
      const streak = (j) => {
        let count = 0;
        for (let r of [...s.results].reverse()) {
          if (!r.win[j]) break;
          count++;
        }
        return count > 1 ? '<mark class="streak">' + count + " in a row!</mark>" : "";
      };
      const face = (j) => player(j, reveal ? s.win[j] ? "win" : "lose" : "idle");
      html = '<div class="scores"><span>' + face(0) + "<i>Zav</i> <b>" + s.score[0] + "</b>" + streak(0) + "</span><span>" + round + "</span><span>" + streak(1) + "<b>" + s.score[1] + "</b><i>Chat</i>" + face(1) + "</span></div>";
      if (choice || poll) {
        html += '<div class="label">Grade ' + s.grade + " \xB7 " + s.grade * 100 + " points</div><h2>" + (choice ? "Zav picks a subject" : s.runoff ? "Subject runoff" : "Chat picks a subject") + '</h2><div class="row">' + subjects.map((x, i) => '<button class="pick" ' + (choice && zav && s.options.includes(i) ? "" : "disabled") + ' data-a="choose" data-i="' + i + '">' + icons[i] + x + "<b>" + (s.options.includes(i) ? poll ? "!" + x.toLowerCase() : s.grade * 100 + " pts" : "\u2014") + "</b></button>").join("") + '</div><p class="sub">' + (choice ? zav ? "Pick a subject. Chat gets the next pick." : "Waiting for Zaviantee\u2026" : local ? "Chat is deciding\u2026" : "Type a subject command in Twitch chat.") + "</p>";
      } else {
        let [category, question] = s.q.includes(" \u2022 ") ? s.q.split(" \u2022 ") : ["", s.q];
        html += '<div class="label">' + subjects[s.subject] + " \xB7 Grade " + s.grade + " \xB7 " + s.value + ' pts</div><h2 class="q">' + esc(question) + "</h2>" + (category ? '<p class="sub">' + esc(category) + "</p>" : "") + '<div class="grid">' + s.choices.map((c, i) => {
          let meter = reveal && s.count ? '<i class="meter" style="width:' + 100 * s.tally[i] / s.count + '%"></i>' : "";
          let label = reveal ? [s.z === i ? "Zav" : "", s.chat === i ? "Chat" : "", s.count ? Math.round(100 * s.tally[i] / s.count) + "%" : ""].filter(Boolean).join(" \xB7 ") : "";
          return '<button class="answer ' + (reveal ? s.correct === i ? "good" : [s.z, s.chat].includes(i) ? "wrong" : "" : "") + '" ' + (phase === "question" && zav ? 'data-a="answer" data-i="' + i + '"' : 'aria-disabled="true" tabindex="-1"') + ' style="opacity:' + (voting && !s.options.includes(i) ? 0.35 : 1) + '"><b>' + letters[i] + "</b>" + meter + esc(c) + (label ? "<small>" + label + "</small>" : "") + "</button>";
        }).join("") + "</div>";
        if (reveal) html += '<div class="stamp">' + (s.win[0] ? s.win[1] ? "Both nailed it!" : "Zav steals it!" : s.win[1] ? "Chat got you!" : "Both missed!") + '</div><p class="sub">' + esc(s.why) + "</p><p>" + ["Zav", "Chat"].map((n, i) => n + " +" + (s.win[i] ? s.value : 0)).join(" &nbsp; \u2022 &nbsp; ") + "</p>" + (host ? btn("next", "Continue \u2192") : "");
        else html += '<p class="sub">' + (voting ? s.runoff ? "Tie! Vote again on the highlighted answers." : "Zav locked in \xB7 " + (local ? "Chat is voting\u2026" : "Type A, B, C or D in Twitch chat") : zav ? matchMedia("(pointer:coarse)").matches ? "Tap an answer to lock it in" : "Click an answer or press 1, 2, 3 or 4" : "Waiting for Zav to lock in\u2026") + "</p>";
      }
      if (s.deadline) html += '<div id="timer" class="row"><span id="seconds"></span><progress id="bar" max="' + (s.deadline - s.opened) + '"></progress><span id="count"></span></div>' + (local ? btn("skip", "Skip vote \u2192", "link") : "");
      if (!local && role === "viewer") html += '<p><a class="link" href="https://www.twitch.tv/zaviantee" target="_blank" rel="noopener">Vote on Twitch \u2197</a></p>';
    }
    stage.innerHTML = '<div class="stageIn">' + html + "</div>";
    music();
    updateTime();
    if (matchMedia("(max-width:760px)").matches) window.scrollTo(0, 0);
  }
  function updateTime() {
    if (!s?.deadline || !$("bar")) return;
    let ms = Math.max(0, s.deadline - Date.now() - offset), sec = Math.ceil(ms / 1e3);
    $("bar").value = ms;
    $("seconds").textContent = sec + "s";
    $("count").textContent = s.count + " votes";
    $("timer").classList.toggle("danger", sec <= 5);
    if (sec !== lastTime && sec <= 10 && !local) sound(sec <= 5 ? 910 : 640, 0.055);
    lastTime = sec;
  }
  function persist() {
    save("active2", s);
    save("history", history);
    if (s) save("used2", s.used);
  }
  function changed() {
    if (s?.stage === "report") {
      confetti();
      sound(940, 0.8);
    }
    if (s?.stage === "reveal" && s.win[0] && !s.win[1]) confetti();
    if (s?.stage === "reveal") sound(s.win[0] ? 780 : 132, 0.55, s.win[0] ? "sine" : "triangle");
    render();
  }
  function bots(force) {
    if (!s?.deadline) return;
    const target = force ? 48 : Math.floor(48 * (Date.now() - s.opened) / (s.deadline - s.opened));
    while (s.count < Math.min(48, target)) {
      let i = Math.random() < 0.32 ? s.lean : pick(s.options);
      vote(s, "bot" + s.count, i, s.opened);
    }
  }
  async function game(a, i) {
    if (busy) return;
    if (!local) return request(a, i);
    if (a === "start") {
      s = init(i, read("used2", {}));
      doors();
    } else if (a === "home" || a === "end") s = null;
    else {
      if (a === "skip") {
        bots(true);
        a = "tick";
      }
      step(s, a, i, a === "tick" ? s.deadline : Date.now(), demo);
      if (s.deadline) {
        s.opened = Date.now();
        s.deadline = s.opened + (s.stage === "poll" ? 1700 : 2600);
        s.lean = s.stage === "vote" && Math.random() < 0.56 && s.options.includes(s.correct) ? s.correct : pick(s.options.filter((x) => x !== s.correct));
      }
      if (s.stage === "report") history.unshift(report(s));
    }
    persist();
    changed();
  }
  async function request(action = "state", i) {
    if (busy) return;
    busy = true;
    try {
      let r = await fetch(config.url, { method: "POST", headers: { "Content-Type": "application/json", ...token ? { Authorization: "Bearer " + token } : {} }, body: JSON.stringify({ action, i, version }), signal: AbortSignal.timeout(8e3) }), d = await r.json();
      if (!r.ok) throw Error(d.error || "Connection unavailable");
      if (d.login) {
        location.href = d.login;
        return;
      }
      offset = d.time - Date.now();
      let roleChanged = role !== d.role;
      role = d.role;
      if (d.history) history = d.history;
      let same = version === d.version;
      version = d.version;
      if (action === "mods" || action === "approve" || action === "remove") {
        modal("<h2>Approved mods</h2>" + d.mods.map((m) => btn(m.ok ? "remove" : "approve", (m.ok ? "Remove " : "Approve ") + esc(m.name), "tag", m.id)).join(""));
        return;
      }
      ready = d.ready !== false;
      if (!d.connected && role !== "viewer") message("Twitch disconnected. Sign in again before continuing.");
      if (same && !roleChanged && action === "state") {
        if (s && d.state) s.count = d.state.count;
        return;
      }
      s = d.state;
      if (action === "start") doors();
      changed();
    } catch (e) {
      message(e.message);
    } finally {
      busy = false;
    }
  }
  function menu() {
    modal("<h2>Class menu</h2>" + btn("history", "Report cards", "tag") + (!local && role === "zav" ? btn("mods", "Manage moderators", "tag") : "") + (!local && ready && !token ? btn("login", "Host login", "tag") : "") + (!local && token ? btn("logout", "Sign out", "link") : "") + (s && role !== "viewer" && s.stage !== "report" ? btn("confirm", "End this game", "link") : ""));
  }
  async function act(a, i) {
    unlock();
    sound(410, 0.065);
    if (a === "login" && !i) return modal("<h2>Host login</h2>" + btn("login", "Zaviantee", "tag", "owner") + btn("login", "Moderator", "tag", "mod"));
    if (a === "menu") return menu();
    if (a === "confirm") return modal("<p>End this game without saving a result?</p>" + btn("end", "End game"));
    if (a === "history") return records();
    if (a === "past") return modal(cards(history[i]));
    if (a === "setup") return modal("<h2>Class length</h2><p>Choose your number of questions.</p>" + [5, 10, 15, 20, 25].map((n) => btn("start", n, "tag", n)).join("") + "<p>Plus a 1,000 point final exam.</p>");
    if (a === "audio") return modal('<h2>Sound</h2><label>Music<input type="range" id="vol" min="0" max="1" step=".01" value="' + vol + '"></label><label>Effects<input type="range" id="fx" min="0" max="1" step=".01" value="' + fx + '"></label>' + btn("mute", muted ? "Unmute" : "Mute"));
    if (dlg.close) dlg.close();
    else dlg.removeAttribute("open");
    if (a === "close") return;
    if (a === "mute") {
      muted = !muted;
      save("mute", muted);
      music();
      return message(muted ? "Muted" : "Sound on");
    }
    if (a === "full") {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (document.fullscreenEnabled && document.documentElement.requestFullscreen) return document.documentElement.requestFullscreen();
      document.body.classList.toggle("compact");
      return;
    }
    if (a === "logout") {
      sessionStorage.removeItem("ticket");
      location.reload();
      return;
    }
    if (a === "home" && !local) {
      s = null;
      render();
      return;
    }
    if (["mods", "approve", "remove", "login"].includes(a)) return request(a, i);
    await game(a, +i);
  }
  document.addEventListener("click", (e) => {
    let b = e.target.closest("[data-a]");
    if (b) act(b.dataset.a, b.dataset.i).catch((e2) => message(e2.message));
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "vol") {
      vol = +e.target.value;
      save("music", vol);
      music();
    }
    if (e.target.id === "fx") {
      fx = +e.target.value;
      save("effects", fx);
      sound();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (dlg.open || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === "Escape") menu();
    else if (e.key === " " && s?.stage === "reveal" && role !== "viewer") {
      e.preventDefault();
      act("next");
    } else if (["m", "f"].includes(e.key.toLowerCase())) act(e.key.toLowerCase() === "m" ? "mute" : "full");
    else if (s?.stage === "question" && role === "zav" && /^[1234]$/.test(e.key)) act("answer", +e.key - 1);
  });
  if (local) {
    $("back").hidden = true;
    s = read("active2", null);
    history = read("history", []);
    render();
  } else {
    token = new URLSearchParams(location.hash.slice(1)).get("ticket") || sessionStorage.getItem("ticket") || "";
    if (token) {
      sessionStorage.setItem("ticket", token);
      window.history.replaceState(null, "", location.pathname);
    }
    request();
    setInterval(() => {
      if (!document.hidden || role !== "viewer") request();
    }, 2500);
  }
  setInterval(() => {
    if (s?.deadline) {
      if (local) bots(false);
      updateTime();
      if (Date.now() + offset >= s.deadline) {
        if (local) game("tick");
        else if (role !== "viewer") request("tick");
      }
    }
  }, 150);
})();
