# Composer Undo/Redo

Discourse theme component that adds **Undo** and **Redo** buttons to the
composer toolbar.

## What it does

- Registers two toolbar buttons in the composer's `extras` group via
  `api.onToolbarCreate`
- Clicking a button focuses the composer textarea and dispatches the
  browser-native undo / redo command (`document.execCommand("undo" | "redo")`)
- Theme-aware styling: icons inherit `--primary-medium` / `--primary-high`
  colors, hover state uses `--primary-low` background

## Why `document.execCommand`?

`execCommand` is officially marked deprecated by the HTML spec, but no
modern Web API replaces it for driving a `<textarea>`'s built-in undo
stack. Every browser still supports it for input / textarea targets,
and Discourse's composer is a plain `<textarea>` — so this remains the
correct primitive. If a future browser drops support, the buttons will
silently no-op (the `try/catch` guards `execCommand` calls).

## Install

In Discourse admin → Customize → Themes → Components → **Install** →
**From a git repository**:

```
https://gitlab.com/Maxiii12/discourse-composer-undo-redo.git
```

Then add the component to your active theme.

## File layout

```
about.json
common/common.scss
javascripts/discourse/api-initializers/composer-undo-redo.js
README.md
```

## Origin

Split out from a larger *Custom Composer* theme component (Discourse
admin theme 29) which previously bundled this with an Arabic-only
`#reply-title` RTL fix. The Arabic fix was moved into the existing
`arabic-morocco-ui` component to keep concerns single-purpose.
