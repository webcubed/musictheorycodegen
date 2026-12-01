// The Rhythm Trainer: rewrite the score block of the outgoing results email.
(function () {
  "use strict";

  if (!/^(www\.)?therhythmtrainer\.com$/.test(location.hostname)) return;
  if (/\/RhythmEmailer\.php/i.test(location.pathname)) return;

  const STORE_KEY = "rtt-email-spoofer-v1";
  const MAX = 9999;
  const DEFAULT_STATE = { correct: 50, attempted: 50, minutes: 0 };

  function clampInt(value, fallback) {
    const n = Number.parseInt(value, 10);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return Math.min(n, MAX);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const saved = JSON.parse(raw);
      return {
        correct: clampInt(saved.correct, DEFAULT_STATE.correct),
        attempted: clampInt(saved.attempted, DEFAULT_STATE.attempted),
        minutes: clampInt(saved.minutes, DEFAULT_STATE.minutes),
      };
    } catch (_) {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {
      /* Storage can be unavailable in private modes. */
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === false || value == null) continue;
        if (key === "text") node.textContent = value;
        else if (key === "class") node.className = value;
        else if (value === true) node.setAttribute(key, "");
        else node.setAttribute(key, String(value));
      }
    }
    for (const child of children || []) node.append(child);
    return node;
  }

  function gameGlobal() {
    const g = window.global;
    return g && typeof g === "object" ? g : null;
  }

  function percentage(correct, attempted) {
    if (!attempted) return 0;
    return Math.floor((correct / attempted) * 100);
  }

  function scoreLine(values) {
    return `Score: ${values.correct} correct out of ${values.attempted} attempted`;
  }

  function percentLine(values) {
    return `Percentage: ${values.percentage}%`;
  }

  function minutesLine(values) {
    return `Minutes: ${values.minutes}`;
  }

  const state = loadState();
  let armed = null;
  let originalGlobals = null;
  const SNAPSHOT_KEYS = ["_98", "_a8", "_b8", "_B8", "_y8", "_z8", "_A8"];

  // The email room builds its POST from globals at SEND time. Rewriting the
  // request as well means the spoof holds even if the game has already reset
  // those globals, or if the panel was armed from the main menu.
  function rewriteEmailBody(body) {
    if (!armed || typeof body !== "string") return body;
    const leadingQuestion = body.charAt(0) === "?";
    let params;
    try {
      params = new URLSearchParams(leadingQuestion ? body.slice(1) : body);
    } catch (_) {
      return body;
    }
    params.set("emailmessageg", scoreLine(armed));
    params.set("emailmessageh", percentLine(armed));
    params.set("emailmessagei", minutesLine(armed));
    return (leadingQuestion ? "?" : "") + params.toString();
  }

  function installSendHook() {
    if (typeof XMLHttpRequest === "undefined") return;
    const proto = XMLHttpRequest.prototype;
    if (!proto.open || !proto.send || proto.__rttsHooked) return;
    const open = proto.open;
    const send = proto.send;
    proto.open = function (method, url) {
      this.__rttsUrl = String(url || "");
      return open.apply(this, arguments);
    };
    proto.send = function (body) {
      let outgoing = body;
      try {
        if (armed && this.__rttsUrl && this.__rttsUrl.indexOf("RhythmEmailer.php") !== -1) {
          outgoing = rewriteEmailBody(body);
        }
      } catch (_) {
        /* Never break the site's request if the rewrite fails. */
      }
      return send.call(this, outgoing);
    };
    proto.__rttsHooked = true;
  }

  const css = `
    #rtts-launcher,
    #rtts-panel,
    #rtts-panel * { box-sizing: border-box; }
    #rtts-launcher {
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 2147483646;
      margin: 0;
      padding: 9px 13px;
      border: 1px solid #17366f;
      border-radius: 8px;
      background: #2e56a8;
      box-shadow: 0 3px 12px rgba(10, 20, 40, .3);
      color: #fff;
      font: 700 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      letter-spacing: .01em;
      cursor: pointer;
    }
    #rtts-launcher:hover { background: #3763bb; }
    #rtts-launcher:active { background: #23478d; }
    #rtts-launcher:focus-visible,
    #rtts-panel button:focus-visible {
      outline: 2px solid #8ab4ff;
      outline-offset: 2px;
    }
    #rtts-panel {
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 2147483647;
      width: 244px;
      max-width: calc(100vw - 24px);
      margin: 0;
      overflow: hidden;
      border: 1px solid #b9c1cd;
      border-radius: 9px;
      background: #f7f8fa;
      box-shadow: 0 9px 28px rgba(12, 22, 40, .28);
      color: #1f2530;
      font: 13px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      text-align: left;
    }
    #rtts-panel[hidden],
    #rtts-launcher[hidden] { display: none !important; }
    #rtts-panel .rtts-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 9px 9px 12px;
      background: #2e56a8;
      color: #fff;
    }
    #rtts-panel .rtts-title {
      display: block;
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: .01em;
    }
    #rtts-panel .rtts-kicker {
      display: block;
      margin-bottom: 2px;
      font-size: 9px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: .12em;
      text-transform: uppercase;
      opacity: .72;
    }
    #rtts-panel .rtts-close {
      flex: none;
      width: 24px;
      height: 24px;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 5px;
      background: transparent;
      color: #fff;
      font: 400 20px/22px system-ui, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-close:hover { background: rgba(255, 255, 255, .16); }
    #rtts-panel .rtts-body { padding: 12px; }
    #rtts-panel .rtts-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    #rtts-panel .rtts-field {
      display: block;
      margin: 0;
      color: #596577;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .06em;
      line-height: 1.3;
      text-transform: uppercase;
    }
    #rtts-panel .rtts-field--minutes { margin-top: 8px; }
    #rtts-panel .rtts-input {
      display: block;
      width: 100%;
      height: 30px;
      margin: 4px 0 0;
      padding: 5px 7px;
      border: 1px solid #b8c0cc;
      border-radius: 5px;
      background: #fff;
      color: #1f2530;
      font: 600 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      font-variant-numeric: tabular-nums;
    }
    #rtts-panel .rtts-input:focus {
      border-color: #2e56a8;
      outline: 2px solid #8ab4ff;
      outline-offset: 0;
    }
    #rtts-panel .rtts-preview {
      margin: 10px 0 9px;
      color: #4f5b6b;
      font-size: 11.5px;
      line-height: 1.4;
    }
    #rtts-panel .rtts-preview b {
      color: #1f2530;
      font-variant-numeric: tabular-nums;
    }
    #rtts-panel .rtts-apply {
      display: block;
      width: 100%;
      min-height: 32px;
      margin: 0;
      padding: 7px 10px;
      border: 1px solid #146b2c;
      border-radius: 6px;
      background: linear-gradient(#2aa14b, #1a8f3c);
      box-shadow: inset 0 1px rgba(255, 255, 255, .24), 0 1px 2px rgba(0, 0, 0, .14);
      color: #fff;
      font: 700 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-apply:hover { background: linear-gradient(#31ad53, #1f9a44); }
    #rtts-panel .rtts-apply:active { background: #187c34; }
    #rtts-panel .rtts-status {
      min-height: 16px;
      margin: 8px 0 0;
      color: #596577;
      font-size: 11.5px;
      line-height: 1.4;
    }
    #rtts-panel .rtts-status[data-tone="ok"] { color: #14742f; }
    #rtts-panel .rtts-status[data-tone="err"] { color: #a52626; }
    #rtts-panel .rtts-badge {
      display: inline-block;
      margin-right: 4px;
      padding: 1px 5px;
      border-radius: 3px;
      background: #e6ebf3;
      color: #5b6676;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: .06em;
      line-height: 1.4;
      text-transform: uppercase;
      vertical-align: 1px;
    }
    #rtts-panel .rtts-badge[data-armed="true"] { background: #dff3e5; color: #14742f; }
    #rtts-panel .rtts-head-actions { display: flex; flex: none; align-items: center; gap: 4px; }
    #rtts-panel .rtts-disarm-head {
      margin: 0;
      padding: 3px 6px;
      border: 1px solid rgba(255, 255, 255, .35);
      border-radius: 4px;
      background: transparent;
      color: #fff;
      font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-disarm-head:hover { background: rgba(255, 255, 255, .14); }
    #rtts-panel .rtts-note {
      margin: 7px 0 0;
      padding-top: 7px;
      border-top: 1px solid #dde2e9;
      color: #7b8492;
      font-size: 10.5px;
      line-height: 1.4;
    }
    @media (prefers-reduced-motion: no-preference) {
      #rtts-panel { animation: rtts-in .13s ease-out; }
      @keyframes rtts-in {
        from { opacity: 0; transform: translateY(5px); }
        to { opacity: 1; transform: translateY(0); }
      }
    }
    @media (max-width: 420px) {
      #rtts-launcher { right: 12px; bottom: 12px; }
      #rtts-panel { right: 12px; bottom: 12px; max-width: calc(100vw - 24px); }
    }
  `;

  const style = el("style", { id: "rtts-style", text: css });
  const mountStyle = () => (document.head || document.documentElement).append(style);
  if (document.head || document.documentElement) mountStyle();
  else document.addEventListener("DOMContentLoaded", mountStyle, { once: true });

  const correctInput = el("input", {
    type: "number",
    id: "rtts-correct",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Correct answers in the spoofed report",
  });
  const attemptedInput = el("input", {
    type: "number",
    id: "rtts-attempted",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Attempted answers in the spoofed report",
  });
  const minutesInput = el("input", {
    type: "number",
    id: "rtts-minutes",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Minutes in the spoofed report",
  });

  const preview = el("p", { class: "rtts-preview", "aria-live": "polite" });
  const status = el("p", { class: "rtts-status", role: "status", "aria-live": "polite" });
  const applyButton = el("button", {
    type: "button",
    class: "rtts-apply",
    text: "Spoof email result",
  });
  const closeButton = el("button", {
    type: "button",
    class: "rtts-close",
    "aria-label": "Close email result spoofer",
    text: "\u00d7",
  });
  const disarmButton = el("button", {
    type: "button",
    class: "rtts-disarm-head",
    text: "Disarm",
  });
  disarmButton.hidden = true;
  const launcher = el("button", {
    type: "button",
    id: "rtts-launcher",
    "aria-expanded": "false",
    "aria-controls": "rtts-panel",
    text: "Spoof email result",
  });
  const panel = el("section", {
    id: "rtts-panel",
    "aria-label": "The Rhythm Trainer email result spoofer",
  }, [
    el("div", { class: "rtts-head" }, [
      el("div", {}, [
        el("span", { class: "rtts-kicker", text: "The Rhythm Trainer" }),
        el("strong", { class: "rtts-title", text: "Email result spoofer" }),
      ]),
      el("div", { class: "rtts-head-actions" }, [disarmButton, closeButton]),
    ]),
    el("div", { class: "rtts-body" }, [
      el("div", { class: "rtts-row" }, [
        el("label", { class: "rtts-field", for: "rtts-correct" }, ["Correct", correctInput]),
        el("label", { class: "rtts-field", for: "rtts-attempted" }, ["Attempted", attemptedInput]),
      ]),
      el("label", { class: "rtts-field rtts-field--minutes", for: "rtts-minutes" }, ["Minutes", minutesInput]),
      preview,
      applyButton,
      status,
      el("p", {
        class: "rtts-note",
        text: "Rewrites the score, percentage and minutes in the next email. Mode, tempo, rhythms and date stay as-is. Open Email Results first, then arm here to preview it; fill in the site's fields and SEND.",
      }),
    ]),
  ]);
  panel.hidden = true;

  correctInput.value = String(state.correct);
  attemptedInput.value = String(state.attempted);
  minutesInput.value = String(state.minutes);

  function readValues() {
    return {
      correct: clampInt(correctInput.value, 0),
      attempted: clampInt(attemptedInput.value, 0),
      minutes: clampInt(minutesInput.value, 0),
    };
  }

  function invalidReason(values) {
    if (values.correct > values.attempted) return "Correct cannot be higher than attempted.";
    return "";
  }

  function paintPreview() {
    const values = armed || readValues();
    if (armed) values.percentage = armed.percentage;
    else values.percentage = percentage(values.correct, values.attempted);
    const minutes = values.minutes === 1 ? "1 minute" : `${values.minutes} minutes`;
    preview.textContent = "";
    preview.append(
      el("span", {
        class: "rtts-badge",
        "data-armed": armed ? "true" : "false",
        text: armed ? "Armed" : "Draft",
      }),
      armed ? " The email will show " : " The email would show ",
      el("b", { text: `${values.correct} correct of ${values.attempted}` }),
      ` (${values.percentage}%) and ${minutes}.`
    );
    applyButton.textContent = armed ? "Update armed result" : "Spoof email result";
    disarmButton.hidden = !armed;
  }

  function setStatus(message, tone) {
    status.textContent = message;
    if (tone) status.dataset.tone = tone;
    else delete status.dataset.tone;
  }

  function snapshotGlobals(g) {
    if (!g || typeof g._98 === "undefined") return null;
    const values = {};
    for (const key of SNAPSHOT_KEYS) {
      values[key] = {
        had: Object.prototype.hasOwnProperty.call(g, key),
        value: g[key],
      };
    }
    return { game: g, values };
  }

  function restoreGlobals() {
    if (!originalGlobals) return;
    const { game, values } = originalGlobals;
    if (game) {
      for (const key of SNAPSHOT_KEYS) {
        const item = values[key];
        if (!item) continue;
        if (item.had) game[key] = item.value;
        else delete game[key];
      }
    }
    originalGlobals = null;
  }

  function disarm(silent) {
    if (!armed && !originalGlobals) return;
    restoreGlobals();
    armed = null;
    paintPreview();
    if (!silent) setStatus("Disarmed. The next email will use the site's own result.", "ok");
  }

  function arm() {
    const values = readValues();
    const invalid = invalidReason(values);
    if (invalid) {
      disarm(true);
      setStatus(invalid, "err");
      paintPreview();
      return;
    }
    values.percentage = percentage(values.correct, values.attempted);

    state.correct = values.correct;
    state.attempted = values.attempted;
    state.minutes = values.minutes;
    saveState(state);

    // Update the live game object too, so an open Email Results screen shows
    // the spoofed score immediately. Keep the pre-arm values so Disarm can put
    // the real report back if the user changes their mind.
    const g = gameGlobal();
    if (g && typeof g._98 !== "undefined") {
      if (!originalGlobals || originalGlobals.game !== g) {
        originalGlobals = snapshotGlobals(g);
      }
      g._98 = values.correct;
      g._a8 = values.attempted;
      g._b8 = values.percentage;
      g._B8 = values.minutes;
      g._y8 = scoreLine(values);
      g._z8 = percentLine(values);
      g._A8 = minutesLine(values);
    }

    armed = values;
    paintPreview();
    const minutesText = values.minutes === 1 ? "1 min" : `${values.minutes} min`;
    setStatus(`Spoof armed: ${values.correct}/${values.attempted} \u00b7 ${values.percentage}% \u00b7 ${minutesText}. The next email will use it.`, "ok");
  }

  function openPanel() {
    launcher.hidden = true;
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    paintPreview();
    correctInput.focus();
    correctInput.select();
  }

  function closePanel() {
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  for (const input of [correctInput, attemptedInput, minutesInput]) {
    input.addEventListener("input", () => {
      const values = readValues();
      state.correct = values.correct;
      state.attempted = values.attempted;
      state.minutes = values.minutes;
      saveState(state);
      if (armed) {
        disarm(true);
        setStatus("Values changed \u2014 click Spoof to arm them again.");
      }
      paintPreview();
    });
  }

  launcher.addEventListener("click", openPanel);
  closeButton.addEventListener("click", closePanel);
  applyButton.addEventListener("click", arm);
  disarmButton.addEventListener("click", () => disarm(false));

  // Keep the game's global key handlers out of the form fields.
  panel.addEventListener("keydown", (event) => event.stopPropagation());
  panel.addEventListener("keypress", (event) => event.stopPropagation());
  panel.addEventListener("keyup", (event) => event.stopPropagation());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.stopPropagation();
      closePanel();
    }
  }, true);

  installSendHook();
  paintPreview();
  setStatus("Set the score, then click Spoof. Nothing changes until you do.");
  const mountPanel = () => document.body.append(launcher, panel);
  if (document.body) mountPanel();
  else document.addEventListener("DOMContentLoaded", mountPanel, { once: true });
})();
