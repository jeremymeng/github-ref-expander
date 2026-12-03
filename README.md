# GitHub Ref Expander

A small Manifest V3 browser extension for `github.com` that rewrites bare
issue/PR references you type into a comment or description box into a
fully-qualified permalink, so the link can never silently point at the wrong
repo.

See [CHANGELOG.md](CHANGELOG.md) for the version history.

## The problem

Type `Fixes #38097` into a GitHub PR/issue textarea and GitHub auto-links
`#38097` **relative to the current repo** when it renders the Markdown. That's
convenient — until:

- the issue or PR gets **transferred** to another repository, or
- you **copy/cherry-pick** the text (e.g. a commit message that says
  `Fixes #38097`) into a comment on a *different* repo.

In both cases the raw Markdown (`#38097`) is ambiguous, so the rendered link
now points at issue `#38097` in the *wrong* repository — silently, with no
warning.

## What this extension does

While you type in a GitHub comment/description textarea, it detects bare
references —

- `#1234`
- `owner/repo#1234` (explicit cross-repo reference)
- `GH-1234`

— and rewrites the raw Markdown in place to a fully-qualified link, e.g.:

```
#1234  →  [#1234](https://github.com/owner/repo/issues/1234)
```

The toolbar popup lets you choose between a labeled Markdown link (the default)
and replacing the reference with the raw URL:

```
#1234  →  https://github.com/owner/repo/issues/1234
```

In labeled-link mode, the visible label stays exactly what you typed (`#1234`,
`owner/repo#1234`, or `GH-1234`), so the rendered comment looks identical but
the link is now permanent. The generated target
always uses GitHub's shared `/issues/N` entry point. It works for both resource
types: an issue opens directly, while a pull request is redirected by GitHub to
its canonical `/pull/N` URL. For example,
`https://github.com/owner/repo/issues/1234` opens
`https://github.com/owner/repo/pull/1234` when `#1234` is a pull request. This
avoids a lookup because the text `#1234` alone does not identify its resource
type.

References inside fenced code blocks (` ``` `), inline code spans (`` ` ``),
or already inside a Markdown link are left untouched, and an already-expanded
link is never re-converted.

### Ways to trigger an expansion

1. **While typing (default: on)** — as soon as you type a space, newline, or
   punctuation right after a bare reference, it's rewritten in place.
2. **On paste** — pasting text (e.g. a commit message) expands every bare
   reference found in the textarea.
3. **Keyboard shortcut** — `Ctrl+Shift+L` (`Cmd+Shift+L` on macOS) expands
   every reference in the focused textarea, or just the current selection if
   you have one selected. Handy for text that was pasted before the extension
   was installed, or for a bare ref inside an already-open tab.
4. **Hover chip (when auto-expand is off)** — a small **⚲** button appears
   next to a detected reference; click it to expand just that one.

Toggle "Auto-expand while typing" and choose the replacement format from the
extension's toolbar popup. Both settings are stored with `chrome.storage.sync`.

## Install

The ZIP files on the [GitHub Releases page](https://github.com/jeremymeng/github-ref-expander/releases)
are **unsigned extension packages**. Install them manually using the steps
below rather than opening the ZIP directly. No build step is needed.

### Chrome / Edge

1. Download `github-ref-expander-chrome-vX.Y.Z.zip` from a release and
   **extract it** to a folder you will keep.
2. Open `chrome://extensions` (or `edge://extensions` on Edge).
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the extracted folder containing
   `manifest.json`.

The installation survives browser restarts. Keep the extracted folder in
place because the browser loads the extension from it. To test from source
instead, select this repository's folder in step 4.

### Firefox

Requires **Firefox 140 or newer**.

1. Download `github-ref-expander-firefox-vX.Y.Z.zip` from a release and
   **extract it**.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** and select `manifest.json` in the
   extracted folder (or in this repository to test from source).

**Firefox removes temporary add-ons when it closes.** For a persistent
installation in regular Firefox, the extension must be distributed as a
Mozilla-signed `.xpi`, obtained through AMO signing for either a public
listing or an unlisted distribution. Renaming the ZIP to `.xpi` does not
bypass the signing requirement.

After loading the extension in either browser, refresh any already-open
GitHub tabs.

For development and release instructions, see the
[developer guide](DEVELOPER.md).

## License

[MIT](LICENSE)
