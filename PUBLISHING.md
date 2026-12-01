# Publishing to Greasy Fork

Upload the built `mtnet-code-studio.user.js` (about 72 KB), not `src/user.js`.
The rest of this repo — sources, tests, QA — stays here.

## Before uploading

```bash
node build.js
node --check mtnet-code-studio.user.js
node test.js
node test-userscript.js
node qa.js            # needs Chromium on PATH and network access
```

Bump `@version` in `src/user.js` before each upload. The current version is
`1.4.1`.

## Listing fields

| Field | Value |
| --- | --- |
| Name | `musictheory.net — Code Studio` |
| Description | `Encode and decode musictheory.net verification codes, with a spoofed progress-report preview.` |
| Language | English |
| License | MIT |
| Namespace | `urn:webcubed:mtn-code-studio` |
| Tags | `musictheory.net`, `music theory`, `verification code`, `progress report` |
| Category | pick the closest education or music option; it is a listing detail, not part of the script |

The name, description, namespace, version, license and matches already live in
the metadata block, so Greasy Fork will read them from the file. The table is
for the form fields that are not metadata.

## Additional info

Paste this into the script's description box:

```md
Code Studio adds a small panel to musictheory.net's exercise and code-checker
pages.

**Encode.** Fill in a name and a session's score and get a real verification
code from the site's own codec. Copy it, or open it in the site's checker in one
click.

**Decode.** Paste a code to see its name, version and records, and load them
into the form to edit and re-encode.

**Auto-detect.** The exercise's settings string and type are read from the page
or its URL, so you do not have to type them.

**Spoof the progress report.** With the toggle on, the site's own Show Progress
Report renders the form's name, score, time and code. This is local: it changes
what your browser shows, not what the site stores. Editing the panel while the
report is open updates it.

**Randomize.** A split button fills in a plausible score and time inside bounds
you set from a small dropdown: total questions, score percentage, time range and
skipped answers. The bounds are remembered, and totals are chosen so the score
range is reachable (if it is not, the panel says so and leaves the form alone).

**Live form.** After the first encode the code follows your edits. Invalid input
is called out on the field immediately, and the code says *Not updating — …*
rather than going quietly out of date.

**Simple by default.** Simple shows just name, score, time and the spoof toggle;
Advanced adds the settings string, type, version and raw payload.

**Native look.** The light theme mirrors the site's own window chrome: system
font, an #f4f4f4 window with white rounded rows, 1px gray borders, beveled gray
buttons, a dark-slate primary and an iOS-style toggle. Dark mode translates the
same layout to a dark palette and follows the system appearance.

**Keystrokes stay in the panel**, so typing a score does not answer the question
underneath.

The panel can be dragged by its header and remembers its position. Its footer
shows whether the site's codec and report builder were found. Decode is
collapsed on exercise pages and open on the code checker. The code dims with an
"out of date" note if you edit the form after encoding.

Notes:

- The script makes no network requests of its own (`@grant none`).
- The codec is copied from the site's own `tenuto.js` at build time, so codes
  verify exactly like codes the site produces.
- The progress report's Name *row* is the exercise name; your name is in the
  report title. That is how the site's report is built.
- On an exercise page, the report's Customized Settings still describe the live
  exercise; only Score and Time are rewritten. The `/verify` page derives all
  of them from the code.
```

## Screenshots

The repo has three, but they predate the native restyle. Regenerate them with
`node qa.js` in a Chromium-capable environment before uploading:

- `qa-exercise.png` — the panel beside a spoofed progress report.
- `qa-verify.png` — a decoded code on `/verify`.
- `qa-chord.png` — the launcher on a chord exercise.

Use the regenerated `qa-exercise.png` as the listing screenshot.

## The one review risk

`src/user.js` contains a minified block: musictheory.net's own codec, lifted
verbatim from the `tenuto.js` served with the exercise page. Greasy Fork's rules
disallow minified *script* code, but they allow an inline library when its
source is identified. The block carries a provenance comment and `build.js` is
the only thing that writes it. It is not obfuscated. That is the answer if a
moderator asks.

The alternative — a clean-room reimplementation — would lose the guarantee that
every code matches the site's own encoder, so it is not included here. Note that
the repo's MIT license covers the original wrapper and UI, not musictheory.net's
codec, which is the site's code.

The progress-report spoof is local and is stated in the description. Greasy
Fork's code rules do not prohibit it, but it is the kind of feature a site or
moderator may have an opinion about; the description says exactly what it does.
