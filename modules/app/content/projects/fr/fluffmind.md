---
slug: fluffmind
locale: fr
order: 1
ref: PRJ-01
title: Fluffmind
visibility: public
lead: true
tagline: "Un carnet de notes en fichiers Markdown, que vous hébergez vous-même. Un éditeur par blocs pour vous, un accès encadré pour vos assistants IA."
status: active
stack: [Rust, axum, SQLite, Nuxt, Vue 3, Reka UI, UnoCSS]
license: MIT
links:
  site: https://chatondearu.github.io/fluffmind
  repo: https://github.com/chatondearu/fluffmind
related: [ai-dev-kit]
---

### Le problème

Vous voulez écrire vos notes, les garder chez vous et laisser vos assistants IA les reprendre, sans leur ouvrir un accès sans limites.

### Ce que ça fait

- Les fichiers Markdown et les liens entre notes sont la seule source.
- Un éditeur par blocs pour écrire.
- Un accès pour les agents, par MCP ou en ligne de commande, en lecture seule ou en écriture, et révocable.

### Comment c'est construit

Un seul programme, qui tourne sur un ordinateur portable ou sur un serveur. Il est écrit en Rust (axum, SQLite), avec une interface Nuxt et Vue 3 (Reka UI, UnoCSS).

### Où ça en est

Le projet est actif, sous licence MIT, avec des versions téléchargeables.
