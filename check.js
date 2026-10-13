// Loads /verify#<code> with NO userscript injected and reports what the
// site's own checker renders.
const { spawn } = require("child_process");
const PORT = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CODE = process.argv[2] || "A-G16Q6-76PKX-ZMS1C-73HD8-1H1ZB-SRA1P-4PPBT-PJ3A5-3ZC5D-3C1KM-Z";

let chrome;
(async () => {
  chrome = spawn("chromium", [
    "--headless=new", `--remote-debugging-port=${PORT}`, "--no-sandbox", "--disable-gpu",
    "--disable-dev-shm-usage", "--window-size=1280,900", "--user-data-dir=/tmp/opencode/mt-chk-profile",
    "--no-first-run", "--no-default-browser-check", "about:blank",
  ], { stdio: ["ignore", "ignore", "ignore"] });
  for (let i = 0; i < 120; i++) {
    try { await fetch(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(250); }
  }

  const url = "https://www.musictheory.net/verify#" + CODE.replace(/-/g, "");
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const ready = new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
  };
  const send = (method, params = {}) => ready.then(() => new Promise((res, rej) => {
    pending.set(++id, { res, rej }); ws.send(JSON.stringify({ id, method, params }));
  }));
  const evalJs = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  };

  await send("Page.enable"); await send("Runtime.enable");
  await send("Page.navigate", { url });
  await sleep(8000);

  const text = await evalJs(`document.body.innerText.replace(/\\n{3,}/g,'\\n\\n').slice(0,1200)`);
  console.log("=== site's own render, no userscript ===");
  console.log(text);
  console.log("=== raw ===");
  console.log(JSON.stringify(text));
  ws.close(); chrome.kill(); process.exit(0);
})().catch((e) => { console.error(e); try { chrome.kill(); } catch {} process.exit(1); });
