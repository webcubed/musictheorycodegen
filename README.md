# music practice toolkit

a userscript for [musictheory.net](https://www.musictheory.net) and [the rhythm trainer](https://www.therhythmtrainer.com). i made it so band practice wouldn't turn into 100 exercises.

## install

1. install [tampermonkey](https://www.tampermonkey.net/) or [violentmonkey](https://violentmonkey.github.io/).
2. install [`practice-toolkit.user.js`](practice-toolkit.user.js).
3. the launcher is in the bottom right on either site.

if you still have `mtnet-code-studio.user.js`, remove it first. the name changed, so you'd get two code studio panels.

## code studio

<img src="docs/code-studio.png" width="420" alt="code studio panel with a name, one record and a generated code">

builds and reads musictheory.net verification codes.

- **encode** takes a score and time and gives you a code. settings and exercise type come from the page, so it matches the exercise you're on. the footer tells you if the site's decoder checked it.
- **decode** is under advanced. paste a code and it fills the form back in.
- **grab from page** re-reads the exercise settings if you changed them.
- **randomize** fills in a score and time. the bounds are behind the caret.
- **spoof progress report** previews the report from the form instead of the live session. it's local only.

simple is the default. advanced adds settings, type, skipped, version, the raw payload and the decoder. the panel follows light/dark mode and remembers where you put it.

## rhythm trainer

<img src="docs/rhythm-trainer.png" width="260" alt="rhythm trainer email result panel, armed with 48 correct out of 50 and 7 minutes">

sets the score that rhythm trainer puts in the results email.

1. open **email results**.
2. set correct, attempted and minutes in the panel, then hit **spoof email result**.
3. check the report, fill in the site's name and email fields, and send like normal.

the script rewrites the score, percentage and minutes lines in the email request. mode, tempo, rhythm pattern and date are left alone. the site still sends the email.

arming from the main menu changes the next email request, but the report only uses the new values if you arm while email results is open. changing a value disarms it. disarm puts the original values back.

the last values are in local storage. no email address is stored.

## how codes work

this is the part i actually wanted to write about. a code is just the session data packed into a string:

- `A` + 5-character groups + `Z`
- payload: 2-bit mode, 40-bit checksum, name flag, then each record's 6-bit type, followed by correct, total-correct, skipped and time as varints
- settings string uses its own 5-bit characters
- everything goes into 5-bit groups, gets a cumulative XOR diff, then maps to the site's 32-character alphabet
- checksum is SHA-1 of the payload, XOR-folded down to 5 bytes
- one slot per record is never sent. it only feeds the checksum, and it has to be 0, which is why the form locks it

the script doesn't have its own copy of the codec. `extract.js` pulls it out of the site's `tenuto.js`, and `build.js` puts it in the userscript, so encode and decode can't drift from what the site expects.

codes aren't signed. the checksum catches typos and edits, not fake scores. a well-formed code for a score you never played still verifies. that's how the format works.

## development

the userscript is generated. edit the source files, not the built one.

```bash
node build.js
node --check practice-toolkit.user.js
node test.js
node test-userscript.js
```

`codec.js` comes from a local copy of musictheory.net's `tenuto.js`:

```bash
node extract.js path/to/tenuto.js
```

the site's bundles aren't in this repo. `check.js <code>` opens the live `/verify` page without the userscript and prints what the site says, which is useful when a code gets rejected.

## notes

- the rhythm trainer panel changes the email request, not the score the site has stored.
- if the sites change their codec, report builder or email endpoint, things can break. code studio shows whether its hooks were found. the rhythm trainer panel can't tell if its endpoint changed.
- not affiliated with either site. use it with your instructor's rules.

## license

the original code is [MIT](LICENSE). the codec in `codec.js` and in the built userscript is extracted from musictheory.net and is still their code, not mine. see [NOTICE.md](NOTICE.md).
