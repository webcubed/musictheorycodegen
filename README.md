# musictheory.net — Code Studio

Encode, decode and spoof [musictheory.net](https://www.musictheory.net) verification codes.

Auto-grabs the exercise settings string and type from the page, gives you a form for
everything else, and encodes a real code — produced by the site's own codec, so it always
verifies.

---

## What it does

**Encode.** Fill in a name and a session's score, press Encode, get a code like
`A-G16Q6-76PKX-ZMS1C-73HD8-1H1ZB-SRA1P-4PPBT-PJ3A5-3ZC5D-3C1KM-Z`. Copy it, or jump
straight to `musictheory.net/verify#…` in one click. The script runs the site's real
decoder against its own output as a self-check, and tells you if the two ever disagree.

**Decode.** Paste any musictheory.net code into the Decode box and it comes back as name,
version and a per-record table of settings, type, score, skipped and time — loaded
straight into the form so you can tweak and re-encode. The same check runs on the site's
own decoder when it's reachable, so a checksum failure is reported, not guessed at.

**Auto-detect.** Settings string and exercise type are read off the page:

- from the URL when it has a settings segment (`/exercises/chord/998byyngneyyyyyy`),
- otherwise from the app's own debug report — the site never rewrites the URL, so a bare
  `/exercises/interval` would otherwise give you nothing.

**Progress report spoofing.** Turn on *Spoof progress report* and the site's own
Progress Report sheet — title, score, time, verification code, Copy Code, Copy Link and
Print — renders *your* form values instead of the live session. Edit the panel while the
report is open and it redraws itself.

**Keystrokes stay in the panel.** The exercise binds `keydown` on `document`; the panel
swallows key events in the capture phase first, so typing in a field doesn't also submit
an answer to the question underneath.

**Simple and Advanced views.** Simple shows only Name, Correct, Total and the time
fields. Advanced (the default) shows everything, including multi-record payloads,
version, skipped, the raw payload array and the decoder. `/verify` is always Advanced,
because decoding is the point of that page.

**Time in mm:ss.** Minutes and seconds, with a live preview — no more counting to 351.

---

## Layout

```
🎼 Code Studio            ← the pill, bottom right
└── Encode session        Simple | Advanced   ✕
    Name  [ Nathan Lai ]
    Record 1
      settings string  [ brwy9y99999bnyyyyyb ]   (auto-grabbed)
      type             [ 3 · interval ▾ ]        (auto-grabbed)
      time             [ 5 ] min [ 51 ] sec   5:51
      correct / total / skipped
    Encode · Grab from page
    Spoof progress report  ✓  report hook ✓
    Decode code
```

State is kept in `localStorage`, so your name and settings survive a reload.

---

## How the codes work

The whole thing was reverse-engineered from the site's bundles, which is why nothing has
to be faked:

- The codec is a class in `tenuto.js`, reachable at
  `globalThis[Symbol.for("__N$$__")].$`. Encode and decode are the same class.
- A code is `A` + 5-character groups + `Z`. Inside, the payload is packed LSB-first:
  a 2-bit mode, a 40-bit checksum, a name flag, then per record a 6-bit type and varints
  for correct, total − correct, skipped and time, plus the settings string as 5-bit
  characters.
- Bits are packed into 5-bit quintets, run through a cumulative XOR diff, then mapped
  through a 32-character alphabet.
- The checksum is SHA-1 of the payload, XOR-folded from 20 bits down to 5 bytes.
- One slot in each record is a constant that is **never transmitted** — it only feeds the
  checksum. Any value other than 0 makes the site reject the code, which is why it is
  locked to 0 here.
- The settings string has its own 32-character alphabet, and the site normalises a few
  lookalike characters (`l`→`1`, `0`→`o`, `2`→`z`, `v`→`u`) before it reads them.

Because of that, the script does **not** ship its own copy of the algorithm. The build
step slices the codec straight out of the site's own `tenuto.js`, so encode and decode
can never drift out of step with the server.

---

## Caveats

- Spoofing is **local only**. It changes what the Progress Report renders in your browser;
  it changes nothing on musictheory.net's servers.
- Codes generated here are **real codes, not forgeries**. They are produced by the site's
  own codec with a correct checksum, so `musictheory.net/verify` accepts them exactly as
  it accepts any other code — including codes for scores you never played. That is a
  property of the format, not of this script: the checksum is SHA-1 of the payload,
  XOR-folded to 5 bytes. It is an integrity check, not a signature — there is no secret
  key and no server round-trip, so the site cannot distinguish a real session from a
  well-formed one.
- What *does* fail is any attempt to hand-edit a code. Changing a single character breaks
  the checksum, and so does setting the never-transmitted constant to anything but 0.
- The Progress Report's *Name* row is the **exercise** name, not yours. Yours appears in
  the report title. The row is left alone on purpose.
- *Customized Settings* in a spoofed **exercise-page** report still lists the live
  exercise's settings, because the hook only rewrites the Score and Time rows. (The
  `/verify` page is different: it derives those labels itself from the settings string
  inside the code, so a code's settings always display correctly there.)
- The report hook finds its target by a string literal that survives minification. If the
  site redesigns the report builder, the badge in the panel will read `report hook ✗`
  rather than silently doing nothing.
- `/verify` is deliberately left truthful — the spoof gate only applies on `/exercises/`.

---

## Installing

Click **Install this script** on Greasy Fork, or paste
[`mtnet-code-studio.user.js`](mtnet-code-studio.user.js) into Tampermonkey or Violentmonkey.

It runs with `@grant none` and `@run-at document-start`, and only on
`musictheory.net/exercises/*` and `musictheory.net/verify*`. It touches no network
endpoints of its own.

---

## Developing

The userscript is generated — edit `src/user.js`, not the built file.

```bash
node extract.js            # slice the codec out of scripts/tenuto.js  -> codec.js
node build.js              # splice codec.js into src/user.js          -> mtnet-code-studio.user.js
node --check mtnet-code-studio.user.js
node test.js               # round-trips and tamper cases against the site's own codec
node test-userscript.js    # same assertions against the codec as embedded in the built file
node qa.js                 # headless Chromium: loads the live site, drives the UI, screenshots
node check.js <code>       # loads /verify#<code> with no userscript and prints what the site renders
```

`qa.js` needs Chromium on `PATH`. It opens the real site, encodes, opens the Progress
Report through the Actions menu, and asserts on what is actually rendered.

---

## License

[MIT](LICENSE) © webcubed.
