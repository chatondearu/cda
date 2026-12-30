---
slug: fluffmind
locale: en
order: 1
ref: PRJ-01
title: Fluffmind
visibility: public
lead: true
tagline: "A notebook of Markdown files that you host yourself. A block editor for you, a controlled access for your AI assistants."
status: active
stack: [Rust, axum, SQLite, Nuxt, Vue 3, Reka UI, UnoCSS]
license: MIT
links:
  site: https://chatondearu.github.io/fluffmind
  repo: https://github.com/chatondearu/fluffmind
related: [ai-dev-kit]
---

### The problem

You want to write your notes, keep them at home and let your AI assistants pick them up, without giving them unlimited access.

### What it does

- Markdown files and the links between notes are the only source.
- A block editor to write with.
- Agent access over MCP or the command line, read-only or write, and revocable.

### How it is built

A single program that runs on a laptop or on a server. It is written in Rust (axum, SQLite), with a Nuxt and Vue 3 interface (Reka UI, UnoCSS).

### Where it stands

The project is active, under the MIT licence, with downloadable releases.
