// Drives headless Chromium over CDP: injects the built userscript on
// document-start, loads the live page, exercises the panel, screenshots.
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const USERSCRIPT = fs.readFileSync(path.join(__dirname, "mtnet-code-studio.user.js"), "utf8");
const PORT = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let chrome;
async function launch() {
  chrome = spawn("chromium", [
    "--headless=new", `--remote-debugging-port=${PORT}`, "--no-sandbox", "--disable-gpu",
    "--disable-dev-shm-usage", "--window-size=1280,900", "--user-data-dir=/tmp/opencode/mt-qa-profile",
    "--no-first-run", "--no-default-browser-check", "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  let err = "";
  chrome.stderr.on("data", (d) => (err += d));
  for (let i = 0; i < 120; i++) {
    try { await fetch(`http://127.0.0.1:${PORT}/json/version`); return; } catch { await sleep(250); }
  }
  throw new Error("chromium did not come up:\n" + err.slice(-2000));
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  let id = 0;
  const ready = new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(m.error.message)) : res(m.result);
    }
  };
  const send = (method, params = {}) =>
    ready.then(() => new Promise((res, rej) => {
      pending.set(++id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    }));
  return { send, close: () => ws.close() };
}

async function openTarget(url) {
  const r = await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  return r.json();
}

const evalJs = async (c, expression) => {
  const r = await c.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails, null, 2));
  return r.result.value;
};

async function run(url, checks) {
  const t = await openTarget(url);
  const c = cdp(t.webSocketDebuggerUrl);
  await c.send("Page.enable");
  await c.send("Runtime.enable");
  await c.send("Page.addScriptToEvaluateOnNewDocument", { source: USERSCRIPT });
  await c.send("Page.navigate", { url });
  await sleep(4500);

  const results = {};
  for (const [name, expression] of Object.entries(checks)) {
    if (name.startsWith("__")) continue;
    results[name] = await evalJs(c, expression);
    console.log(`${name}: ${JSON.stringify(results[name])}`);
  }
  const shot = await c.send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(__dirname, checks.__shot || "shot.png"), Buffer.from(shot.data, "base64"));
  c.close();
  return results;
}

(async () => {
  await launch();
  const shared = {
    mounted: `!!document.querySelector('.mtc') && !!document.querySelector('.mtc-panel')`,
    href: `location.href`,
    status: `document.querySelector('.mtc-meta[role=status]')?.textContent || ''`,
    recordCount: `document.querySelectorAll('.mtc-rec').length`,
    settings: `document.querySelector('.mtc-rec input[type=text]')?.value || ''`,
    type: `document.querySelector('.mtc-rec select')?.value || ''`,
    typeName: `document.querySelector('.mtc-rec select')?.selectedOptions[0]?.text || ''`,
    registry: `(function(){try{return JSON.stringify(globalThis.TenutoBridge.getRegistryInfo(location.href))}catch(e){return 'ERR '+e}})()`,
  };

  console.log("--- /exercises/interval ---");
  const a = await run("https://www.musictheory.net/exercises/interval", Object.assign({}, shared, {
    __shot: "qa-exercise.png",
    encode: `(function(){document.querySelector('.mtc-btn')?.click();
      [...document.querySelectorAll('.mtc-b')].find(b=>b.textContent==='Grab from page').click();
      document.getElementById('mtc-name').value='Nathan Lai';
      document.getElementById('mtc-name').dispatchEvent(new Event('input',{bubbles:true}));
      const r=document.querySelectorAll('.mtc-rec')[0];
      const q=(i)=>r.querySelectorAll('input[type=number]')[i];
      q(0).value=351;q(0).dispatchEvent(new Event('input',{bubbles:true}));
      q(1).value=40;q(1).dispatchEvent(new Event('input',{bubbles:true}));
      q(2).value=40;q(2).dispatchEvent(new Event('input',{bubbles:true}));
      q(3).value=0;q(3).dispatchEvent(new Event('input',{bubbles:true}));
      [...document.querySelectorAll('.mtc-b')].find(b=>b.textContent==='Encode').click();
      return document.querySelector('.mtc-code')?.textContent||'NO CODE';})()`,
    selfCheck: `document.querySelector('#mtc-encout .mtc-ok,#mtc-encout .mtc-err')?.textContent||''`,
    panelBox: `(function(){const p=document.querySelector('.mtc-panel');if(!p)return 'NONE';
      const r=p.getBoundingClientRect(), vis=getComputedStyle(p).display!=='none';
      return JSON.stringify({w:Math.round(r.width),h:Math.round(r.height),visible:vis,
        inViewport:r.top>=0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1});})()`,
    decodeRound: `(function(){const el=document.querySelector('.mtc-code'); if(!el) return 'NO CODE';
      const ta=document.querySelector('.mtc textarea'); ta.value=el.textContent;
      [...document.querySelectorAll('.mtc-b')].find(b=>b.textContent==='Decode').click();
      return document.querySelector('#mtc-decout .mtc-meta')?.textContent||'NO DECODE';})()`,
    hookState: `document.getElementById('mtc-hook')?.textContent||''`,
    openReport: `(async function(){
      const box=document.getElementById('mtc-spoof');
      if(box && !box.checked){box.click();}
      const find=(t)=>[...document.querySelectorAll('*')].filter(e=>!e.children.length&&(e.textContent||'').trim()===t);
      const fire=(e)=>{
        for(const t of ['pointerdown','mousedown','pointerup','mouseup','click'])
          e.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window}));
      };
      const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
      document.querySelector('.mtc-x')?.click();
      await sleep(300);
      let item=find('Show Progress Report');
      const dump=()=>{
        const vis=[...document.querySelectorAll('*')].filter(e=>{
          if(e.children.length) return false;
          const r=e.getBoundingClientRect();
          return r.width>0&&r.height>0&&r.top>=0&&r.top<innerHeight;
        }).map(e=>(e.textContent||'').trim()).filter(t=>t&&t.length<40);
        return JSON.stringify({actions:!!document.querySelector('[aria-label="Actions"]'),
          labels:[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')),
          vis:vis.slice(0,60)});
      };
      if(!item.length){
        const btn=document.querySelector('[aria-label="Actions"]')||
          [...document.querySelectorAll('[aria-label]')].find(e=>/action|menu|more|option/i.test(e.getAttribute('aria-label')));
        if(btn){ fire(btn); await sleep(900); item=find('Show Progress Report'); }
        else return 'NO ACTIONS BTN '+dump();
      }
      if(!item.length) return 'NO ITEM '+dump();
      fire(item[0]); await sleep(1500);
      const keys=['Name','Score','Time'], rows={};
      for(const e of document.querySelectorAll('*')){
        if(e.children.length) continue;
        const k=(e.textContent||'').trim();
        if(!keys.includes(k)||rows[k]) continue;
        rows[k]=(e.nextElementSibling?.textContent||e.parentElement?.nextElementSibling?.textContent||'').trim();
      }
      const code=[...document.querySelectorAll('*')].filter(e=>!e.children.length&&!e.closest('.mtc')&&e.getBoundingClientRect().width>0)
        .map(e=>(e.textContent||'').trim()).find(t=>/^A-[A-Z0-9]+(-[A-Z0-9]+)+-Z$/.test(t))||'';
      const m=/Progress Report for [^\\n]*/.exec(document.body.innerText||'');
      return JSON.stringify({rows, code, title:m?m[0]:'', hook:document.getElementById('mtc-hook')?.textContent||''});
    })()`,
  }));
  console.log("--- /verify#<code> ---");
  const code = a.encode;
  const b = await run("https://www.musictheory.net/verify#" + String(code).replace(/-/g, ""), Object.assign({}, shared, {
    __shot: "qa-verify.png",
    decoded: `document.getElementById('mtc-name')?.value||''`,
  }));

  console.log("--- /exercises/chord/<settings> ---");
  const c = await run("https://www.musictheory.net/exercises/chord/998byyngneyyyyyy", Object.assign({}, shared, {
    __shot: "qa-chord.png",
  }));

  chrome.kill();
  const must = (cond, label, got) => {
    if (!cond) console.log(`FAIL ${label}: ${JSON.stringify(got)}`);
    return !!cond;
  };
  const spoofed = (raw, code) => {
    let r;
    try { r = JSON.parse(raw); } catch { return false; }
    const bad = !/^Progress Report for Nathan Lai/.test(r.title) ||
                r.rows.Name !== "Interval Identification" ||
                r.rows.Score !== "40/40, 100%" || r.rows.Time !== "5:51" ||
                r.code !== code || !/spoofed/.test(r.hook);
    if (bad) console.log("FAIL report detail: " + raw);
    return !bad;
  };
  const pass = [
    must(a.mounted === true, "mounted", a.mounted),
    must(a.status.includes("site hook ✓"), "site-hook status", a.status),
    must(a.type === "3", "type", a.type),
    must(a.settings.length > 0, "live settings fallback", a.settings),
    must(/^A-.+-Z$/.test(String(a.encode)), "encode", a.encode),
    must(a.selfCheck.includes("✓"), "self-check", a.selfCheck),
    must(/"visible":true/.test(String(a.panelBox)) && /"inViewport":true/.test(String(a.panelBox)), "panel geometry", a.panelBox),
    must(a.decodeRound.includes("✓"), "decode round-trip", a.decodeRound),
    must(b.decoded === "Nathan Lai", "verify-page decode", b.decoded),
    must(a.hookState.includes("✓"), "report hook installed", a.hookState),
    must(spoofed(a.openReport, a.encode), "spoofed progress report", a.openReport),
    must(c.settings === "998byyngneyyyyyy" && c.type === "5", "url-borne settings + chord type", `${c.settings}/${c.type}`),
  ].every(Boolean);
  console.log(pass ? "\nQA PASS" : "\nQA FAIL");
  process.exit(pass ? 0 : 1);
})().catch((e) => { console.error(e); try { chrome.kill(); } catch {} process.exit(1); });
