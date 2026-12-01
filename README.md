# Music practice cheeser

A userscript with progress check spoofing for [musictheory.net](https://www.musictheory.net) and [therhythmtrainer.com](https://www.therhythmtrainer.com). (winkel kids i gotchu)

## How to install

1. Install the [tampermonkey](https://www.tampermonkey.net/) or [violentmonkey](https://violentmonkey.github.io/) extension.
2. Install the userscript from [GreasyFork](https://greasyfork.org/en/scripts/608379-music-practice-toolkit) or `practice-toolkit.user.js`.
3. The launcher is in the bottom right on either site.

> [!NOTE]
> If you still have `mtnet-code-studio.user.js`, remove it first.

## Music theory code gen

<img src="docs/code-studio.png" width="420" alt="code studio panel with a name, one record and a generated code">

builds and reads legitimate musictheory.net verification codes. (Explanation below)

- **encode** takes a score and time and gives you a code. settings and exercise type come from the page, so it matches the exercise you're on. the footer tells you if the site's decoder checked it.
- **decode** is under advanced. paste a code and it fills the form back in.
- **grab from page** re-reads the exercise settings if you changed them.
- **randomize** fills in a score and time. the bounds are specified in a menu.
- **spoof progress report** makes the progress report draw data from the menu rather than the session.

Simple is the default. Advanced mode adds settings, type, skipped, version, the raw payload and the decoder. The panel follows light/dark mode and remembers your preference.

## rhythm trainer

<img src="docs/rhythm-trainer.png" width="260" alt="rhythm trainer email result panel, armed with 48 correct out of 50 and 7 minutes">

sets the score that rhythm trainer puts in the results email.

1. open **email results**.
2. set correct, attempted and minutes in the panel, then hit **spoof email result**.
3. check the report, fill in the site's name and email fields, and send like normal.

the script rewrites the score, percentage and minutes lines in the email request. mode, tempo, rhythm pattern and date are left alone. the email works btw

arming from the main menu changes the next email request, but the report only uses the new values if you arm while email results is open. changing a value disarms it. disarm puts the original values back.

## how musictheory.net codes work

A code is the session data packed into a string:

- `A` + 5-character groups + `Z`
- payload: 3-bit mode, 40-bit checksum, name-encoding flag, then each record's 6-bit type, followed by correct, total-correct, skipped and time as varints
- settings string uses its own 5-bit characters
- everything goes into 5-bit groups, gets a cumulative XOR diff, then maps to the site's 32-character alphabet
- checksum is SHA-1 of the payload, XOR-folded down to 5 bytes
- one slot per record is never sent. it only feeds the checksum, and it has to be 0, which is why the payload builder fixes it at 0

### inside the codec

The encoder builds a list of values, writes them as individual bits, pads the bit list to a multiple of 25, packs it into 5-bit symbols, applies a position-dependent XOR diff, and maps the result through the code alphabet. The decoder runs that pipeline backwards and only returns data when the checksum matches.

The settings alphabet and the code alphabet are different:

- settings: `ybndrfg8ejkmcpqxot1uwisza345h769`
- codes: `093E7W8FXGKJTRBPN4ZHCD6SQ21MY5AV`

The bitstream starts with a 3-bit mode, a 40-bit checksum, and one bit that says whether the player name uses the 5-bit alphabet or UTF-8 bytes. Mode 1 is the short form for one record and version 0. Mode 2 covers multiple records or a nonzero version and stores the name, record count and version in the header.

Each record starts with a zero bit for the site's unused record-name path, followed by a 6-bit exercise type, the correct count, total minus correct, skipped count and time in seconds. Those four numbers are 7-bit varints. The settings string is length-prefixed and written as 5-bit symbols. In mode 1 the player name is written after the record; in mode 2 it is in the header. Names that fit the settings alphabet use 5-bit symbols, and names with other characters switch to UTF-8 bytes. The decoder title-cases a name that used the 5-bit path, so a name can come back with different capitalization.

After the fields are packed, the diff is `x[i] = 31 & (x[i] ^ x[i - 1] ^ (i & 31))`. The decoder applies the same operation with the previous symbol to undo it. The symbols then map through the code alphabet, the encoder inserts hyphens every five characters, and the result is wrapped in `A` and `Z`. The parser uppercases input, folds `O` to `0` and `I`/`L` to `1`, drops separators, and rejects a code that is not framed by `A` and `Z`.

The checksum is SHA-1 over the name and record fields, XOR-folded into five bytes and stored as 40 bits. It is an integrity check, not a signature. The sixth value in each record payload is not transmitted with the record, but it is still part of the checksum. `buildPayload()` fixes it at zero; changing it in a hand-built payload invalidates the code.

the script doesn't have its own copy of the codec. `extract.js` pulls it out of the site's `tenuto.js`, and `build.js` puts it in the userscript, so encode and decode can't drift from what the site expects.

codes aren't signed. the checksum catches typos and edits, not fake scores. a well-formed code for a score you never played still verifies. that's how the format works.

### finding the codec

The codec was not reconstructed from the format above. The functions have generated names that change between builds, so the extraction is deliberate: the shim around the extracted block only supplies the namespace object and exports `N$3st`. The extraction uses two markers around the codec IIFE; they are tied to the bundle. If musictheory.net ships a different build, extraction fails instead of silently producing a stale codec.

At runtime, Code Studio includes the site's current static `N$s9` when collecting candidates, but every candidate is confirmed by behavior probing: `findSiteDecoder` walks `globalThis[Symbol.for("__N$$__")].$`, feeds candidates a probe callback, and keeps the one that decodes the probe and returns `true`. This is what keeps it working when the generated names change. The status line says the site's decoder accepted the code only when that probe succeeded and the live decoder agrees.

The probe is a real code generated from `["MT Probe", 0, "3i", 3, 1, 1, 0, 0, 1]`. `test.js` round-trips a known payload and checks tampering and framing; `test-userscript.js` checks the known code and round trips against the built file.

## how the hooks work

### musictheory.net report builder

The progress report has no documented API. `installReportHook` starts at the site's namespace (`globalThis[Symbol.for("__N$$__")].$`), scans the objects on it, and wraps a two-argument method whose source contains `Exercise Information`. The original method still builds the report; the wrapper passes its return value through `spoofReport`, which replaces the score, time, percentage and code, then the Score/Time rows when the panel has a name set.

The panel can also refresh an already-open report. `installSheetHook` finds the site's two-argument request method by its `.identifier)` source shape and captures the sheet object. `reportUpdate` then finds the zero-argument method on that sheet that calls the request method. Every form edit is saved, debounced for 100 ms, and, if spoofing is on, that update method is called again. This is why the report follows the panel even though the panel never touches the report DOM directly.

### rhythm trainer email

The Rhythm Trainer keeps the values that go into the result in `window.global`; those keys and the POST field names came from inspecting the page and the request Send makes. `arm()` snapshots `_98`, `_a8`, `_b8`, `_B8`, `_y8`, `_z8` and `_A8`, then sets correct, attempted, percentage, minutes and the formatted Score/Percentage/Minutes lines. `disarm()` restores the snapshot, including deleting keys that were not there before.

The request is rewritten at the XHR boundary. `installSendHook` records the URL in `open`; `send` parses a `RhythmEmailer.php` body as `URLSearchParams` and replaces `emailmessageg`, `emailmessageh` and `emailmessagei` only while armed. The rest of the POST, including mode, tempo, rhythm pattern and date, is untouched. If the panel is armed while the results screen is open, the updated `window.global` values change the report too; arming from the main menu only patches the next request.

## development

the userscript is generated. edit the source files, not the built one.

```bash
node build.js
node --check practice-toolkit.user.js
node test.js
node test-userscript.js
```

`test.js` covers round-trip, canonical re-encoding, UTF-8 names, multiple records, the nonzero constant slot, tampering and framing. `test-userscript.js` extracts the codec from the built file and repeats the known-code and round-trip checks, so a bad splice fails the build test.

The fixed single-record fixture is `["Example Student", 0, "998byyngneyyyyyy", 11, 40, 40, 0, 0, 351]`. It encodes to `A-9WXMC-VW55V-WT0RE-HD7XM-FBFPH-KNEFZ-TZZH4-Z6MXC-CJF8J-8PJY7-MB2T1-Z`; `test-userscript.js` checks that exact code, and both test files round-trip the decoded payload.

### what lives where

- `src/user.js`: Code Studio, the codec wrapper, page/URL grabbing, validation, panel, report hooks.
- `src/rhythm-trainer.js`: email panel, global snapshots, XHR rewrite, storage and CSS.
- `codec.js`: extracted site codec.
- `extract.js`: regenerates `codec.js` from `tenuto.js`.
- `build.js`: splices the codec and rhythm module into the userscript.
- `test.js`, `test-userscript.js`: codec tests.
- `check.js`: opens the live `/verify` page without the userscript and prints the site's response.

`codec.js` comes from a local copy of musictheory.net's `tenuto.js`:

```bash
node extract.js path/to/tenuto.js
```

the site's bundles aren't in this repo. `check.js <code>` opens the live `/verify` page without the userscript and prints what the site says, which is useful when a code gets rejected.

## notes

- the rhythm trainer panel changes the email request, not the score the site has stored. (everything passes visually on the send email screen so that's all you need)
- if the sites change their codec, report builder or email endpoint, things can break. code studio shows whether its hooks were found. the rhythm trainer panel can't tell if its endpoint changed.

## license

the original code is [MIT](LICENSE). the codec in `codec.js` and in the built userscript is extracted from musictheory.net and remains musictheory.net's code. see [NOTICE.md](NOTICE.md).
