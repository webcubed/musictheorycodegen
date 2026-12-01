# Music Practice Toolkit

A single userscript for two music-practice sites:

- **Code Studio** on [musictheory.net](https://www.musictheory.net) — build, inspect and preview verification codes.
- **Rhythm Trainer** on [The Rhythm Trainer](https://www.therhythmtrainer.com) — set the score shown in the next emailed result.

Both tools run in the page, use the sites' own interfaces, and keep their settings in local storage. Nothing is sent anywhere except the requests the sites already make.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`practice-toolkit.user.js`](practice-toolkit.user.js) and confirm the install.
3. Visit either site. A small launcher appears in the bottom-right corner.

If you already installed the old `mtnet-code-studio.user.js`, remove it first. The name and namespace changed, so the manager will not upgrade it in place; leaving it installed gives you two Code Studio panels.

The script uses `@grant none` and only matches the exercise and verification pages on musictheory.net, plus therhythmtrainer.com.

---

## Code Studio

<img src="docs/code-studio.png" width="420" alt="Code Studio panel with a name, one record and a generated code">

Code Studio turns a session's details into a musictheory.net verification code, and turns a code back into those details.

### Encoding

Enter a name, time, score and total, then press **Encode**. The settings string and exercise type are read from the page, so the code matches the exercise you are on. The result can be copied or opened directly on `/verify`.

The panel checks its own output with the site's decoder. If the site is reachable, the footer reads **Site codec hooked**; the code is then known to verify before you use it. If the site's decoder cannot be reached, the built-in copy is used and the footer says so.

### Decoding

Switch to **Advanced**, open **Decode a code**, paste a code, and press **Decode**. The code is unpacked into the form: name, version, and one record per encoded session, including settings, type, score, skipped answers and time. From there you can edit any field and encode it again.

### The progress report

**Spoof progress report** changes the Progress Report that musictheory.net renders in your browser. The title, score, time and code come from the form instead of the live session, so you can see how a report will look before you have a code to enter. This is a preview: it does not change anything stored by the site.

The report redraws while the panel is open. Turn the switch off to return to the real session.

### The rest of the panel

- **Simple / Advanced** — Simple keeps the fields you need for an ordinary code. Advanced adds the settings string, type, skipped answers, version, the raw payload, and the decoder.
- **Randomize** — fills the score and time within limits you choose. The limits live behind the caret so they do not take up room.
- **Grab from page** — reads the current exercise again if you change its settings after opening the panel.
- **Live editing** — after the first encode, changing a field re-encodes the code. An invalid score or settings string is marked on the field, and the old code is dimmed rather than left looking current.
- **Theme** — the panel follows the site's light or dark appearance and respects reduced-motion settings.

### How the codes work

A code is a compact, checksummed representation of the session. The encoder and decoder are the ones musictheory.net already ships: the build extracts the codec from the site's own bundle, so the panel and the site always agree on the format.

Briefly, the payload is packed into 5-bit groups, diffed with a running XOR, mapped through the site's alphabet, and prefixed with `A` and suffixed with `Z`. The checksum is derived from the payload, which is why a hand-edited code fails while a code produced by the site's codec passes.

The site's bundles are not part of this repository. See [Development](#development) for how `codec.js` is generated.

---

## Rhythm Trainer

<img src="docs/rhythm-trainer.png" width="260" alt="Rhythm Trainer email result panel, armed with 48 correct out of 50 and 7 minutes">

The Rhythm Trainer emails a result after an exercise. This panel sets the score that the email will contain.

### Using it

1. Open **Email Results** on the site.
2. Open **Spoof email result**, enter the correct answers, attempted answers and minutes, and press **Spoof email result**. The panel arms and shows the exact score, percentage and time the email will use.
3. The report uses the armed values while you preview it. Fill in the site's name and email fields and press **SEND** as usual. The site sends the email; the script does not.

Arming from the main menu still rewrites the next email, but it cannot update a report that is not open yet. Open **Email Results** first if you want to see the values before sending. If you change a value after arming, the panel disarms itself; press **Spoof email result** again to arm the new values. **Disarm** puts the site's original result back, both in the panel and in the live report.

### What changes

The script rewrites the score, percentage and minutes fields in the request the site sends to its email endpoint. Mode, tempo, rhythm pattern and date are left alone. The site still renders the report and sends the email through its normal flow.

The panel's state is stored locally, so the last values are still there after a reload. No email address is stored. The last correct, attempted and minutes values are kept in local storage.

---

## Development

The userscript is generated. Edit the source files, not `practice-toolkit.user.js`.

```
src/user.js             Code Studio, userscript metadata and host checks
src/rhythm-trainer.js   Rhythm Trainer module
codec.js                generated musictheory.net codec
build.js                writes the combined userscript
extract.js              regenerates codec.js from a local tenuto.js
test.js                 codec tests
test-userscript.js      tests against the codec embedded in the built file
check.js                opens a code on musictheory.net/verify without the userscript
docs/                   README screenshots
```

Build and test:

```bash
node build.js
node --check practice-toolkit.user.js
node test.js
node test-userscript.js
```

To regenerate the codec, save a local copy of musictheory.net's `tenuto.js` and run:

```bash
node extract.js path/to/tenuto.js
```

`codec.js` is generated by that step. The site's original bundles are deliberately not included in the repository.

`check.js <code>` opens the live `/verify` page in a Chromium browser, without the userscript, and prints the result the site itself renders. It is useful when a code is rejected and you need to tell the code apart from the panel.

---

## Notes and limits

- Code Studio's report preview is local to your browser. It does not create a session, submit a score or change musictheory.net's records.
- The Rhythm Trainer panel changes the outgoing email request, not the site's stored score. The email is sent by the site's own SEND button.
- Both tools depend on the sites' current page structure. Code Studio reports whether its codec and report hooks were found. The Rhythm Trainer panel cannot detect a changed email endpoint: if the site changes it, the panel will still arm, but the outgoing request will not be rewritten.
- This is an independent project, not affiliated with musictheory.net or The Rhythm Trainer. Use it with the sites' terms and your instructor's expectations in mind.

## License

The original code in this repository is released under the [MIT license](LICENSE). The extracted musictheory.net codec in `codec.js` and in the built userscript remains the site's code and is included only so the userscript can interoperate with the site. See [NOTICE.md](NOTICE.md) for that distinction.
